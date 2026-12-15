import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Injectable, NotFoundException, Param, ParseUUIDPipe, Patch, Post, Query, Req } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiProperty, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Prisma, Role } from "./generated/prisma/client";
import bcrypt from "bcrypt";
import { AuthRequest, Profile, ProfileResponse, publicUser, Roles } from "./auth";
import { PrismaService } from "./database";
import { CreateClassDto, CreateNewsDto, CreateUserDto, ListUsersQueryDto, UpdateClassDto, UpdateNewsDto, UpdateUserDto } from "./dto";

export const classSelect = { id: true, name: true } satisfies Prisma.ClassSelect;
const classDetails = { teacher: { select: { id: true, name: true } } };
const learnerRoles = [Role.TEACHER, Role.STUDENT];
export const uuid = new ParseUUIDPipe({ version: "4" });

async function hashPassword(password: string) {
  if (Buffer.byteLength(password) > 72 || !password.trim()) {
    throw new BadRequestException("Password harus berisi teks dan maksimal 72 byte.");
  }
  return bcrypt.hash(password, 12);
}

@Injectable()
export class SchoolService {
  constructor(private readonly db: PrismaService) {}

  users(actor: Profile, query?: string) {
    const where: Prisma.UserWhereInput = actor.role === Role.ADMIN
      ? { role: { in: learnerRoles } }
      : { role: Role.STUDENT, class: { teacherId: actor.id } };
    if (query) {
      const match = { contains: query.replace(/[\\%_]/g, "\\$&"), mode: Prisma.QueryMode.insensitive };
      where.OR = [{ name: match }, { username: match }, { subject: match }, { class: { name: match } }];
    }
    return this.db.user.findMany({ where, select: publicUser, orderBy: { createdAt: "desc" } });
  }

  private async ensureClass(classId?: string | null) {
    if (!classId || !(await this.db.class.findUnique({ where: { id: classId }, select: { id: true } }))) {
      throw new BadRequestException("Pilih kelas murid yang tersedia.");
    }
  }

  private async ensureTeacher(teacherId?: string | null) {
    if (teacherId && !(await this.db.user.findFirst({ where: { id: teacherId, role: Role.TEACHER }, select: { id: true } }))) {
      throw new BadRequestException("Pilih akun Guru yang tersedia.");
    }
  }

  async createUser({ password, ...dto }: CreateUserDto) {
    if (dto.role === Role.STUDENT) await this.ensureClass(dto.classId);
    return this.db.user.create({
      data: {
        ...dto,
        classId: dto.role === Role.STUDENT ? dto.classId : null,
        subject: dto.role === Role.TEACHER ? dto.subject : null,
        passwordHash: await hashPassword(password),
      },
      select: publicUser,
    });
  }

  async updateUser(id: string, { password, classId, subject, ...dto }: UpdateUserDto) {
    const user = await this.db.user.findUnique({ where: { id, role: { in: learnerRoles } }, select: { role: true } });
    if (!user) throw new NotFoundException("Akun Guru atau Murid tidak ditemukan.");
    if (user.role === Role.STUDENT && classId !== undefined) await this.ensureClass(classId);
    return this.db.user.update({
      where: { id, role: user.role },
      data: {
        ...dto,
        classId: user.role === Role.STUDENT ? classId : undefined,
        subject: user.role === Role.TEACHER ? subject : undefined,
        passwordHash: password === undefined ? undefined : await hashPassword(password),
      },
      select: publicUser,
    });
  }

  async deleteUser(id: string) {
    await this.db.user.delete({ where: { id, role: { in: learnerRoles } }, select: { id: true } });
  }

  classes(actor: Profile) {
    if (actor.role === Role.ADMIN) {
      return this.db.class.findMany({ include: classDetails, orderBy: { name: "asc" } });
    }
    const where = actor.role === Role.TEACHER ? { teacherId: actor.id } : { id: actor.classId ?? undefined, students: { some: { id: actor.id } } };
    return this.db.class.findMany({ where, select: classSelect, orderBy: { name: "asc" } });
  }

  async createClass(dto: CreateClassDto) {
    await this.ensureTeacher(dto.teacherId);
    return this.db.class.create({ data: dto, include: classDetails });
  }

  async updateClass(id: string, dto: UpdateClassDto) {
    await this.ensureTeacher(dto.teacherId);
    return this.db.class.update({ where: { id }, data: dto, include: classDetails });
  }

  async deleteClass(id: string) {
    await this.db.class.delete({ where: { id }, select: { id: true } });
  }

  news() {
    return this.db.news.findMany({ orderBy: { createdAt: "desc" } });
  }

  createNews(dto: CreateNewsDto) {
    return this.db.news.create({ data: dto });
  }

  updateNews(id: string, dto: UpdateNewsDto) {
    return this.db.news.update({ where: { id }, data: dto });
  }

  async deleteNews(id: string) {
    await this.db.news.delete({ where: { id }, select: { id: true } });
  }
}

class ClassResponse {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ type: String, nullable: true, required: false }) teacherId?: string | null;
}

class NewsResponse extends CreateNewsDto {
  @ApiProperty() id!: string;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}

@ApiTags("Pengguna")
@ApiBearerAuth()
@ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
@ApiResponse({ status: 403, description: "Peran tidak memiliki akses" })
@Controller("users")
export class UsersController {
  constructor(private readonly school: SchoolService) {}

  @Get()
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: "Daftar akun akademik sesuai cakupan akses" })
  @ApiResponse({ status: 200, type: [ProfileResponse] })
  list(@Req() request: AuthRequest, @Query() query: ListUsersQueryDto) { return this.school.users(request.user, query.q); }

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Daftarkan akun Guru atau Murid" })
  @ApiResponse({ status: 201, type: ProfileResponse })
  @ApiResponse({ status: 400, description: "Input atau kelas tidak valid" })
  @ApiResponse({ status: 409, description: "Username sudah digunakan" })
  create(@Body() dto: CreateUserDto) { return this.school.createUser(dto); }

  @Patch(":id")
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Perbarui profil atau password akun akademik" })
  @ApiResponse({ status: 200, type: ProfileResponse })
  @ApiResponse({ status: 404, description: "Akun tidak ditemukan" })
  @ApiResponse({ status: 409, description: "Username sudah digunakan" })
  update(@Param("id", uuid) id: string, @Body() dto: UpdateUserDto) { return this.school.updateUser(id, dto); }

  @Delete(":id")
  @Roles(Role.ADMIN)
  @HttpCode(204)
  @ApiOperation({ summary: "Hapus akun tanpa rekam akademik terkait" })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 409, description: "Akun memiliki rekam akademik terkait" })
  remove(@Param("id", uuid) id: string) { return this.school.deleteUser(id); }
}

@ApiTags("Kelas")
@ApiBearerAuth()
@ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
@ApiResponse({ status: 403, description: "Peran tidak memiliki akses" })
@Controller("classes")
export class ClassesController {
  constructor(private readonly school: SchoolService) {}

  @Get()
  @ApiOperation({ summary: "Daftar kelas sesuai cakupan akses" })
  @ApiResponse({ status: 200, type: [ClassResponse] })
  list(@Req() request: AuthRequest) { return this.school.classes(request.user); }

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Buat kelas dan tetapkan Guru jika tersedia" })
  @ApiResponse({ status: 201, type: ClassResponse })
  @ApiResponse({ status: 409, description: "Nama kelas sudah digunakan" })
  create(@Body() dto: CreateClassDto) { return this.school.createClass(dto); }

  @Patch(":id")
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Perbarui kelas atau penugasan Guru" })
  @ApiResponse({ status: 200, type: ClassResponse })
  @ApiResponse({ status: 404, description: "Kelas tidak ditemukan" })
  update(@Param("id", uuid) id: string, @Body() dto: UpdateClassDto) { return this.school.updateClass(id, dto); }

  @Delete(":id")
  @Roles(Role.ADMIN)
  @HttpCode(204)
  @ApiOperation({ summary: "Hapus kelas yang belum memiliki data akademik" })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 409, description: "Kelas masih digunakan" })
  remove(@Param("id", uuid) id: string) { return this.school.deleteClass(id); }
}

@ApiTags("Berita")
@ApiBearerAuth()
@ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
@ApiResponse({ status: 403, description: "Peran tidak memiliki akses" })
@Controller("news")
export class NewsController {
  constructor(private readonly school: SchoolService) {}

  @Get()
  @ApiOperation({ summary: "Baca berita sekolah" })
  @ApiResponse({ status: 200, type: [NewsResponse] })
  list() { return this.school.news(); }

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Publikasikan berita sekolah" })
  @ApiResponse({ status: 201, type: NewsResponse })
  create(@Body() dto: CreateNewsDto) { return this.school.createNews(dto); }

  @Patch(":id")
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Perbarui berita sekolah" })
  @ApiResponse({ status: 200, type: NewsResponse })
  @ApiResponse({ status: 404, description: "Berita tidak ditemukan" })
  update(@Param("id", uuid) id: string, @Body() dto: UpdateNewsDto) { return this.school.updateNews(id, dto); }

  @Delete(":id")
  @Roles(Role.ADMIN)
  @HttpCode(204)
  @ApiOperation({ summary: "Hapus berita sekolah" })
  @ApiResponse({ status: 204 })
  remove(@Param("id", uuid) id: string) { return this.school.deleteNews(id); }
}
