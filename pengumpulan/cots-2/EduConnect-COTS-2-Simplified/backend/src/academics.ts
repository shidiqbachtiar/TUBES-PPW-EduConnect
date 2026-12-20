import { BadRequestException, Body, ConflictException, Controller, Delete, ForbiddenException, Get, HttpCode, Injectable, NotFoundException, Param, Patch, Post, Put, Query, Req } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiProperty, ApiResponse, ApiTags } from "@nestjs/swagger";
import { AttendanceStatus, Prisma, Role, Task } from "./generated/prisma/client";
import { AuthRequest, Profile, Roles } from "./auth";
import { PrismaService } from "./database";
import { AttendanceDto, AttendanceQueryDto, CreateTaskDto, GradeDto, SubmitDto, UpdateTaskDto } from "./dto";
import { classSelect, uuid } from "./school";

const taskDetails = { class: { select: classSelect }, author: { select: { name: true } } };
const submissionDetails = { task: { select: { title: true } }, student: { select: { name: true } } };
const serializable = { isolationLevel: Prisma.TransactionIsolationLevel.Serializable };

@Injectable()
export class AcademicsService {
  constructor(private readonly db: PrismaService) {}

  tasks(actor: Profile) {
    const where: Prisma.TaskWhereInput = actor.role === Role.ADMIN ? {} : {
      OR: [
        { classId: null },
        actor.role === Role.TEACHER
          ? { class: { teacherId: actor.id } }
          : { class: { students: { some: { id: actor.id } } } },
      ],
    };
    return this.db.task.findMany({ where, include: taskDetails, orderBy: { createdAt: "desc" } });
  }

  private async checkClass(tx: Prisma.TransactionClient, actor: Profile, classId?: string | null) {
    if (!classId) {
      if (actor.role === Role.TEACHER) throw new ForbiddenException("Guru harus memilih kelas yang ditangani.");
      return;
    }
    const section = await tx.class.findUnique({ where: { id: classId }, select: { teacherId: true } });
    if (!section) throw new NotFoundException("Kelas tidak ditemukan.");
    if (actor.role === Role.TEACHER && section.teacherId !== actor.id) {
      throw new ForbiddenException("Kelas di luar tanggung jawab Guru.");
    }
  }

  private async getWritableTask(tx: Prisma.TransactionClient, actor: Profile, id: string) {
    const task = await tx.task.findUnique({ where: { id } });
    if (!task) throw new NotFoundException("Tugas tidak ditemukan.");
    if (actor.role === Role.TEACHER && task.authorId !== actor.id) {
      throw new ForbiddenException("Guru hanya dapat mengelola tugas buatannya.");
    }
    await this.checkClass(tx, actor, task.classId);
    return task;
  }

  createTask(actor: Profile, { dueDate, ...dto }: CreateTaskDto) {
    return this.db.$transaction(async (tx) => {
      await this.checkClass(tx, actor, dto.classId);
      return tx.task.create({ data: { ...dto, dueDate: new Date(dueDate), authorId: actor.id }, include: taskDetails });
    }, serializable);
  }

  updateTask(actor: Profile, id: string, { dueDate, classId, ...dto }: UpdateTaskDto) {
    return this.db.$transaction(async (tx) => {
      const task = await this.getWritableTask(tx, actor, id);
      if (classId !== undefined && classId !== task.classId) {
        await this.checkClass(tx, actor, classId);
        if (await tx.submission.count({ where: { taskId: id } })) {
          throw new ConflictException("Kelas tugas tidak dapat diubah setelah ada pengumpulan.");
        }
      }
      return tx.task.update({
        where: { id },
        data: { ...dto, classId, dueDate: dueDate === undefined ? undefined : new Date(dueDate) },
        include: taskDetails,
      });
    }, serializable);
  }

  async deleteTask(actor: Profile, id: string) {
    await this.db.$transaction(async (tx) => {
      await this.getWritableTask(tx, actor, id);
      await tx.task.delete({ where: { id }, select: { id: true } });
    }, serializable);
  }

  submissions(actor: Profile) {
    const where = actor.role === Role.STUDENT ? { studentId: actor.id } : { class: { teacherId: actor.id } };
    return this.db.submission.findMany({ where, include: submissionDetails, orderBy: { submittedAt: "desc" } });
  }

  submit(actor: Profile, taskId: string) {
    return this.db.$transaction(async (tx) => {
      const task = await tx.task.findUnique({ where: { id: taskId }, select: { classId: true } });
      if (!task) throw new NotFoundException("Tugas tidak ditemukan.");
      const student = await tx.user.findUniqueOrThrow({ where: { id: actor.id }, select: { classId: true } });
      if (!student.classId || (task.classId && task.classId !== student.classId)) {
        throw new ForbiddenException("Tugas tidak tersedia untuk kelas Murid.");
      }
      return tx.submission.create({
        data: { taskId, studentId: actor.id, classId: student.classId },
        include: submissionDetails,
      });
    }, serializable);
  }

  grade(actor: Profile, id: string, grade: number) {
    return this.db.$transaction(async (tx) => {
      const item = await tx.submission.findUnique({ where: { id }, select: { classId: true } });
      if (!item) throw new NotFoundException("Pengumpulan tidak ditemukan.");
      await this.checkClass(tx, actor, item.classId);
      return tx.submission.update({ where: { id }, data: { grade }, include: submissionDetails });
    }, serializable);
  }

  attendance(actor: Profile, { classId, date }: AttendanceQueryDto) {
    return this.db.$transaction(async (tx) => {
      await this.checkClass(tx, actor, classId);
      return tx.attendance.findMany({ where: { classId, date: new Date(date) } });
    }, serializable);
  }

  saveAttendance(actor: Profile, studentId: string, dto: AttendanceDto) {
    return this.db.$transaction(async (tx) => {
      await this.checkClass(tx, actor, dto.classId);
      const student = await tx.user.findUnique({ where: { id: studentId, role: Role.STUDENT }, select: { classId: true } });
      if (!student) throw new NotFoundException("Murid tidak ditemukan.");
      if (student.classId !== dto.classId) throw new BadRequestException("Murid tidak terdaftar pada kelas tersebut.");
      const key = { studentId, classId: dto.classId, date: new Date(dto.date) };
      return tx.attendance.upsert({
        where: { studentId_classId_date: key },
        create: { ...key, status: dto.status },
        update: { status: dto.status },
      });
    }, serializable);
  }
}

class TaskResponse {
  @ApiProperty() id!: string;
  @ApiProperty() title!: string;
  @ApiProperty() subject!: string;
  @ApiProperty() description!: string;
  @ApiProperty({ format: "date-time" }) dueDate!: Task["dueDate"];
  @ApiProperty({ type: String, nullable: true }) classId!: string | null;
  @ApiProperty({ type: String, nullable: true }) authorId!: string | null;
}

class SubmissionResponse {
  @ApiProperty() id!: string;
  @ApiProperty() taskId!: string;
  @ApiProperty() studentId!: string;
  @ApiProperty() classId!: string;
  @ApiProperty({ type: Number, nullable: true, minimum: 0, maximum: 100 }) grade!: number | null;
  @ApiProperty() submittedAt!: Date;
}

class AttendanceResponse {
  @ApiProperty() id!: string;
  @ApiProperty() studentId!: string;
  @ApiProperty() classId!: string;
  @ApiProperty() date!: Date;
  @ApiProperty({ enum: AttendanceStatus }) status!: AttendanceStatus;
}

@ApiTags("Tugas")
@ApiBearerAuth()
@ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
@ApiResponse({ status: 403, description: "Peran, kelas atau kepemilikan di luar cakupan" })
@Controller("tasks")
export class TasksController {
  constructor(private readonly academics: AcademicsService) {}

  @Get()
  @ApiOperation({ summary: "Daftar tugas sesuai kelas dan peran" })
  @ApiResponse({ status: 200, type: [TaskResponse] })
  list(@Req() request: AuthRequest) { return this.academics.tasks(request.user); }

  @Post()
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: "Buat tugas untuk kelas; Admin juga dapat membuat tugas global" })
  @ApiResponse({ status: 201, type: TaskResponse })
  @ApiResponse({ status: 400, description: "Input tidak valid" })
  create(@Req() request: AuthRequest, @Body() dto: CreateTaskDto) { return this.academics.createTask(request.user, dto); }

  @Patch(":id")
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: "Perbarui tugas dalam cakupan pengelolaan" })
  @ApiResponse({ status: 200, type: TaskResponse })
  @ApiResponse({ status: 404, description: "Tugas tidak ditemukan" })
  @ApiResponse({ status: 409, description: "Kelas tugas telah memiliki pengumpulan" })
  update(@Req() request: AuthRequest, @Param("id", uuid) id: string, @Body() dto: UpdateTaskDto) { return this.academics.updateTask(request.user, id, dto); }

  @Delete(":id")
  @Roles(Role.ADMIN, Role.TEACHER)
  @HttpCode(204)
  @ApiOperation({ summary: "Hapus tugas yang belum memiliki pengumpulan" })
  @ApiResponse({ status: 204 })
  @ApiResponse({ status: 409, description: "Tugas memiliki pengumpulan" })
  remove(@Req() request: AuthRequest, @Param("id", uuid) id: string) { return this.academics.deleteTask(request.user, id); }
}

@ApiTags("Pengumpulan dan nilai")
@ApiBearerAuth()
@ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
@ApiResponse({ status: 403, description: "Peran atau kelas di luar cakupan" })
@Controller("submissions")
export class SubmissionsController {
  constructor(private readonly academics: AcademicsService) {}

  @Get()
  @Roles(Role.TEACHER, Role.STUDENT)
  @ApiOperation({ summary: "Baca pengumpulan pribadi atau kelas yang ditangani" })
  @ApiResponse({ status: 200, type: [SubmissionResponse] })
  list(@Req() request: AuthRequest) { return this.academics.submissions(request.user); }

  @Post()
  @Roles(Role.STUDENT)
  @ApiOperation({ summary: "Tandai tugas sebagai dikumpulkan oleh Murid yang masuk" })
  @ApiResponse({ status: 201, type: SubmissionResponse })
  @ApiResponse({ status: 409, description: "Tugas telah dikumpulkan" })
  submit(@Req() request: AuthRequest, @Body() dto: SubmitDto) { return this.academics.submit(request.user, dto.taskId); }

  @Patch(":id/grade")
  @Roles(Role.TEACHER)
  @ApiOperation({ summary: "Simpan nilai pengumpulan dalam kelas yang ditangani" })
  @ApiResponse({ status: 200, type: SubmissionResponse })
  @ApiResponse({ status: 400, description: "Nilai harus bilangan bulat 0–100" })
  @ApiResponse({ status: 404, description: "Pengumpulan tidak ditemukan" })
  grade(@Req() request: AuthRequest, @Param("id", uuid) id: string, @Body() dto: GradeDto) { return this.academics.grade(request.user, id, dto.grade); }
}

@ApiTags("Absensi")
@ApiBearerAuth()
@Roles(Role.TEACHER)
@ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
@ApiResponse({ status: 403, description: "Peran atau kelas di luar cakupan" })
@Controller("attendance")
export class AttendanceController {
  constructor(private readonly academics: AcademicsService) {}

  @Get()
  @ApiOperation({ summary: "Baca absensi berdasarkan kelas dan tanggal" })
  @ApiResponse({ status: 200, type: [AttendanceResponse] })
  list(@Req() request: AuthRequest, @Query() dto: AttendanceQueryDto) { return this.academics.attendance(request.user, dto); }

  @Put(":studentId")
  @ApiOperation({ summary: "Catat atau perbarui absensi kelas untuk satu Murid dan tanggal" })
  @ApiResponse({ status: 200, type: AttendanceResponse })
  @ApiResponse({ status: 400, description: "Input tidak valid atau Murid berbeda kelas" })
  save(@Req() request: AuthRequest, @Param("studentId", uuid) studentId: string, @Body() dto: AttendanceDto) {
    return this.academics.saveAttendance(request.user, studentId, dto);
  }
}
