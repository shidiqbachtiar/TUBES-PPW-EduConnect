import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcrypt";
import client from "../dist/generated/prisma/client.js";
import { initialNews, initialTasks, initialUsers } from "../../src/data/mockData.js";

const { PrismaClient, Role } = client;
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Isi DATABASE_URL terlebih dahulu.");
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
const mode = process.argv[2];
const username = (process.env.SEED_ADMIN_USERNAME || "admin").trim().toLowerCase();
const adminPassword = process.env.SEED_ADMIN_PASSWORD;
const demoPassword = process.env.SEED_DEMO_PASSWORD;
const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

function parseDate(value) {
  const [day, month, year] = value.split(" ");
  return new Date(Date.UTC(Number(year), months.indexOf(month), Number(day)));
}

function demoId(group, id) {
  return `00000000-0000-4000-800${group}-${String(id).padStart(12, "0")}`;
}

function verifyPassword(value) {
  if (!value || value.trim().length < 12 || Buffer.byteLength(value) > 72) {
    throw new Error("Password seed harus berisi minimal 12 karakter dan maksimal 72 byte.");
  }
}

async function seed() {
  if (mode !== "--admin" && mode !== "--demo") {
    throw new Error("Pilih --admin untuk bootstrap akun atau --demo untuk lingkungan lokal.");
  }
  if (!/^[a-z0-9][a-z0-9._-]{2,49}$/.test(username)) throw new Error("Username seed tidak valid.");
  if (mode === "--demo") {
    const database = new URL(process.env.DATABASE_URL);
    if (process.env.NODE_ENV === "production" || !["localhost", "127.0.0.1", "[::1]"].includes(database.hostname)) {
      throw new Error("Seed demo hanya tersedia untuk PostgreSQL lokal pengembangan.");
    }
    verifyPassword(demoPassword);
  }
  verifyPassword(adminPassword);
  const adminHash = await bcrypt.hash(adminPassword, 12);
  const demoHash = mode === "--demo" ? await bcrypt.hash(demoPassword, 12) : null;

  await db.$transaction(async (tx) => {
    const existing = await tx.user.findUnique({ where: { username } });
    if (existing && existing.role !== Role.ADMIN) throw new Error("Username seed sudah digunakan oleh akun akademik.");
    const admin = existing ?? await tx.user.create({
      data: { username, name: "Administrator", role: Role.ADMIN, passwordHash: adminHash },
    });
    if (!demoHash) return;

    const teachers = new Map();
    for (const teacher of initialUsers.filter((item) => item.role === "Guru")) {
      const user = await tx.user.upsert({
        where: { id: demoId("1", teacher.id) }, update: {},
        create: { id: demoId("1", teacher.id), username: teacher.name.toLowerCase().replace(/\s+/g, "."), name: teacher.name,
          role: Role.TEACHER, subject: teacher.className, passwordHash: demoHash },
      });
      teachers.set(teacher.name, user.id);
    }
    const sections = new Map();
    for (const name of ["XI Geomatika", "XI RPL", "X RPL"]) {
      const section = await tx.class.upsert({
        where: { name: name.toUpperCase() }, update: {},
        create: { name: name.toUpperCase(), teacherId: teachers.get(name === "X RPL" ? "Dedi Kurniawan" : "Budi Santoso") },
      });
      sections.set(name, section.id);
    }
    for (const student of initialUsers.filter((item) => item.role === "Murid")) {
      await tx.user.upsert({
        where: { id: demoId("1", student.id) }, update: {},
        create: { id: demoId("1", student.id), username: student.name.toLowerCase().replace(/\s+/g, "."), name: student.name,
          role: Role.STUDENT, classId: sections.get(student.className), passwordHash: demoHash },
      });
    }
    for (const { id, date, ...news } of initialNews) {
      await tx.news.upsert({ where: { id: demoId("2", id) }, update: {},
        create: { ...news, id: demoId("2", id), createdAt: parseDate(date) } });
    }
    for (const { id, dueDate, assignedClass, ...task } of initialTasks) {
      await tx.task.upsert({ where: { id: demoId("3", id) }, update: {},
        create: { ...task, id: demoId("3", id), dueDate: parseDate(dueDate),
          classId: sections.get(assignedClass), authorId: admin.id } });
    }
  });
  console.log(mode === "--demo" ? "Data demo lokal tersedia." : "Akun Admin tersedia.");
}

try {
  await seed();
} finally {
  await db.$disconnect();
}
