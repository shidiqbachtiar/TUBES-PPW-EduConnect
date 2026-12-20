import "reflect-metadata";
import { randomUUID } from "node:crypto";
import { NestFactory } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { NestExpressApplication } from "@nestjs/platform-express";
import { Role } from "../src/generated/prisma/client";
import bcrypt from "bcrypt";
import request from "supertest";
import { AppModule, configureApp } from "../src/app";
import { PrismaService } from "../src/database";

const testDatabase = process.env.TEST_DATABASE_URL;
const suite = testDatabase ? describe : describe.skip;

suite("REST API dengan PostgreSQL", () => {
  jest.setTimeout(25_000);
  let app: NestExpressApplication;
  let db: PrismaService;
  let sectionA: string;
  let sectionB: string;
  let studentAId: string;
  let admin: string;
  let teacherA: string;
  let teacherB: string;
  let studentA: string;
  let studentB: string;
  const password = "Fixture-Pass-2026!";
  const suffix = randomUUID().slice(0, 8);
  const aiKey = process.env.GROQ_API_KEY;
  const http = () => request(app.getHttpServer());
  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

  async function login(username: string) {
    const result = await http().post("/api/auth/login").send({ username, password }).expect(200);
    expect(result.body.user.passwordHash).toBeUndefined();
    expect(result.body.accessToken).toEqual(expect.any(String));
    return result.body.accessToken as string;
  }

  beforeAll(async () => {
    if (!testDatabase || process.env.NODE_ENV === "production" || !new URL(testDatabase).pathname.endsWith("_test")) {
      throw new Error("TEST_DATABASE_URL harus menunjuk database khusus dengan nama berakhiran _test.");
    }
    process.env.DATABASE_URL = testDatabase;
    process.env.JWT_SECRET = randomUUID() + randomUUID();
    app = await NestFactory.create<NestExpressApplication>(AppModule, { logger: false });
    configureApp(app);
    await app.init();
    db = app.get(PrismaService);
    const hash = await bcrypt.hash(password, 4);
    const create = (name: string, role: Role, classId?: string) => db.user.create({
      data: { name, username: `${name}-${suffix}`, role, classId, passwordHash: hash },
    });
    const [adminUser, a, b] = await Promise.all([
      create("admin", Role.ADMIN), create("gurua", Role.TEACHER), create("gurub", Role.TEACHER),
    ]);
    sectionA = (await db.class.create({ data: { name: `A-${suffix}`, teacherId: a.id } })).id;
    sectionB = (await db.class.create({ data: { name: `B-${suffix}`, teacherId: b.id } })).id;
    const [s, t] = await Promise.all([create("murida", Role.STUDENT, sectionA), create("muridb", Role.STUDENT, sectionB)]);
    studentAId = s.id;
    [admin, teacherA, teacherB, studentA, studentB] = await Promise.all(
      [adminUser, a, b, s, t].map((user) => login(user.username))
    );
  });

  afterEach(() => { jest.restoreAllMocks(); });
  afterAll(async () => {
    await app?.close();
    if (aiKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = aiKey;
  });

  it("memeriksa health, Swagger, login, profil, token kedaluwarsa dan pembatasan role", async () => {
    await http().get("/api/health").expect(200, { status: "ok", database: "up" });
    const docs = await http().get("/api/docs-json").expect(200);
    expect(docs.body.paths["/api/ai/task-draft"].post.security).toContainEqual({ bearer: [] });
    await http().post("/api/auth/login").send({ username: `admin-${suffix}`, password: "salah" }).expect(401);
    await http().post("/api/auth/login").send({ username: " " }).expect(400);
    await http().get("/api/auth/me").expect(401);
    await http().get("/api/auth/me").set(auth("invalid")).expect(401);
    const expired = app.get(JwtService).sign({ sub: studentAId }, { expiresIn: -1 });
    await http().get("/api/auth/me").set(auth(expired)).expect(401);
    const profile = await http().get("/api/auth/me").set(auth(studentA)).expect(200);
    expect(profile.body).toMatchObject({ role: Role.STUDENT, classId: sectionA });
    await http().get("/api/users").set(auth(studentA)).expect(403);
    await http().get("/api/attendance").set(auth(studentA)).expect(403);
    await http().options("/api/news").set("Origin", "http://localhost:5173")
      .set("Access-Control-Request-Method", "GET").expect(204)
      .expect("Access-Control-Allow-Origin", "http://localhost:5173");
    const blocked = await http().get("/api/news").set(auth(admin)).set("Origin", "https://example.invalid").expect(200);
    expect(blocked.headers["access-control-allow-origin"]).toBeUndefined();
  });

  it("menjalankan CRUD akun, kelas dan berita dengan validasi dan konflik", async () => {
    const section = await http().post("/api/classes").set(auth(admin)).send({ name: `  TEST  ${suffix} ` }).expect(201);
    const classId = section.body.id;
    expect(section.body.name).toBe(`TEST ${suffix.toUpperCase()}`);
    await http().patch("/api/classes/" + classId).set(auth(admin)).send({ teacherId: null }).expect(200);
    const account = { username: `new-${suffix}`, name: "  Siswa Baru  ", role: "STUDENT", classId, password };
    await http().post("/api/users").set(auth(admin)).send({ ...account, passwordHash: "x" }).expect(400);
    const user = await http().post("/api/users").set(auth(admin)).send(account).expect(201);
    expect(user.body.name).toBe("Siswa Baru");
    expect(user.body.passwordHash).toBeUndefined();
    const matches = await http().get("/api/users").query({ q: `  NEW-${suffix}  ` }).set(auth(admin)).expect(200);
    expect(matches.body).toEqual([expect.objectContaining({ id: user.body.id })]);
    await http().get("/api/users").query({ q: account.username }).set(auth(teacherA)).expect(200, []);
    await http().post("/api/users").set(auth(admin)).send(account).expect(409);
    await http().delete("/api/classes/" + classId).set(auth(admin)).expect(409);
    await http().patch("/api/users/" + user.body.id).set(auth(admin)).send({ name: "Diperbarui" }).expect(200);
    await http().delete("/api/users/" + user.body.id).set(auth(admin)).expect(204);
    await http().delete("/api/classes/" + classId).set(auth(admin)).expect(204);
    const article = await http().post("/api/news").set(auth(admin)).send({
      title: "  Pengumuman uji  ", category: "Event", summary: " Informasi uji ",
    }).expect(201);
    expect(article.body.title).toBe("Pengumuman uji");
    await http().patch("/api/news/" + article.body.id).set(auth(admin)).send({ category: "Lomba" }).expect(200);
    const list = await http().get("/api/news").set(auth(studentA)).expect(200);
    expect(list.body).toContainEqual(expect.objectContaining({ id: article.body.id, category: "Lomba" }));
    await http().delete("/api/news/" + article.body.id).set(auth(admin)).expect(204);
    await http().delete("/api/news/" + article.body.id).set(auth(admin)).expect(404);
    await http().delete("/api/news/invalid").set(auth(admin)).expect(400);
  });

  it("membatasi tugas, pengumpulan dan nilai per kelas serta mempertahankan nilai nol", async () => {
    const task = { title: "Tugas kelas A", subject: "Web", dueDate: "2026-12-30", classId: sectionA };
    await http().post("/api/tasks").set(auth(teacherB)).send(task).expect(403);
    await http().post("/api/tasks").set(auth(studentA)).send(task).expect(403);
    await http().post("/api/tasks").set(auth(teacherA)).send({ ...task, dueDate: "2026-02-30" }).expect(400);
    const created = await http().post("/api/tasks").set(auth(teacherA)).send(task).expect(201);
    const taskId = created.body.id;
    await http().patch("/api/tasks/" + taskId).set(auth(teacherA)).send({ description: "Buat HTML." }).expect(200);
    await http().patch("/api/tasks/" + taskId).set(auth(teacherB)).send({ title: "Di luar kelas" }).expect(403);
    const outside = await http().get("/api/tasks").set(auth(studentB)).expect(200);
    expect(outside.body).not.toContainEqual(expect.objectContaining({ id: taskId }));
    await http().post("/api/submissions").set(auth(studentB)).send({ taskId }).expect(403);
    await http().post("/api/submissions").set(auth(studentA)).send({ taskId, studentId: randomUUID() }).expect(400);
    const submission = await http().post("/api/submissions").set(auth(studentA)).send({ taskId }).expect(201);
    await http().post("/api/submissions").set(auth(studentA)).send({ taskId }).expect(409);
    const url = "/api/submissions/" + submission.body.id + "/grade";
    await http().patch(url).set(auth(teacherB)).send({ grade: 100 }).expect(403);
    await http().patch(url).set(auth(studentA)).send({ grade: 100 }).expect(403);
    await http().patch(url).set(auth(teacherA)).send({ grade: 101 }).expect(400);
    await http().patch(url).set(auth(teacherA)).send({ grade: 0 }).expect(200);
    const own = await http().get("/api/submissions").set(auth(studentA)).expect(200);
    expect(own.body).toContainEqual(expect.objectContaining({ id: submission.body.id, grade: 0 }));
    await http().get("/api/submissions").set(auth(studentB)).expect(200, []);
    await http().get("/api/submissions").set(auth(teacherB)).expect(200, []);
    await http().delete("/api/tasks/" + taskId).set(auth(admin)).expect(409);
    await http().patch("/api/tasks/" + taskId).set(auth(admin)).send({ classId: sectionB }).expect(409);
  });

  it("mencatat dan memperbarui satu baris absensi per murid, kelas, tanggal", async () => {
    const date = "2026-12-13";
    const path = "/api/attendance/" + studentAId;
    const entry = { date, classId: sectionA, status: "HADIR" };
    await http().put(path).set(auth(teacherB)).send(entry).expect(403);
    await http().put(path).set(auth(teacherA)).send({ ...entry, status: "X" }).expect(400);
    const first = await http().put(path).set(auth(teacherA)).send(entry).expect(200);
    const second = await http().put(path).set(auth(teacherA)).send({ ...entry, status: "IZIN" }).expect(200);
    expect(second.body.id).toBe(first.body.id);
    const list = await http().get("/api/attendance").query({ date, classId: sectionA }).set(auth(teacherA)).expect(200);
    expect(list.body).toEqual([expect.objectContaining({ status: "IZIN" })]);
    await http().get("/api/attendance").query({ date, classId: sectionA }).set(auth(teacherB)).expect(403);
  });

  it("mengizinkan draf AI bagi Guru dan menyimpan tugas hanya setelah konfirmasi", async () => {
    process.env.GROQ_API_KEY = "mock-for-e2e";
    const fetcher = jest.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
      choices: [{ message: { content: JSON.stringify({ title: "Draf HTML", description: "Susun halaman HTML." }) } }],
    }));
    const path = "/api/ai/task-draft";
    const before = await db.task.count({ where: { classId: sectionA } });
    await http().post(path).send({ topic: "Tugas HTML" }).expect(401);
    await http().post(path).set(auth(studentA)).send({ topic: "Tugas HTML" }).expect(403);
    await http().post(path).set(auth(teacherA)).send({ topic: " " }).expect(400);
    await http().post(path).set(auth(teacherA))
      .send({ topic: "Tugas HTML", difficulty: "invalid", instructions: "a".repeat(401) }).expect(400);
    const draft = await http().post(path).set(auth(teacherA))
      .send({ topic: "Tugas HTML", subject: "Web", difficulty: "Dasar", instructions: "Dua soal" }).expect(200);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(await db.task.count({ where: { classId: sectionA } })).toBe(before);
    const saved = await http().post("/api/tasks").set(auth(teacherA)).send({
      ...draft.body, title: "Draf HTML disunting Guru", subject: "Web", classId: sectionA, dueDate: "2026-12-30",
    }).expect(201);
    expect(await db.task.findUnique({ where: { id: saved.body.id } })).toMatchObject({
      title: "Draf HTML disunting Guru", description: "Susun halaman HTML.",
    });
  });
});
