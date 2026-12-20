import { Transform } from "class-transformer";
import { IsDateString, IsEnum, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Matches, Max, MaxLength, Min, MinLength, ValidateIf } from "class-validator";
import { ApiProperty, ApiPropertyOptional, OmitType, PartialType } from "@nestjs/swagger";
import { AttendanceStatus, Role } from "./generated/prisma/client";

const trim = ({ value }: { value: unknown }) => typeof value === "string" ? value.trim() : value;
const normalizeUsername = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim().toLowerCase() : value;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const categories = ["Prestasi", "Lomba", "Event", "Pengumuman"];

export class LoginDto {
  @ApiProperty({ maxLength: 50 })
  @Transform(normalizeUsername)
  @IsString()
  @Matches(/^[a-z0-9][a-z0-9._-]{2,49}$/)
  username!: string;

  @ApiProperty({ format: "password", maxLength: 72 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(72)
  password!: string;
}

export class CreateUserDto extends LoginDto {
  @ApiProperty({ format: "password", minLength: 8, maxLength: 72 })
  @MinLength(8)
  declare password: string;

  @ApiProperty({ maxLength: 100 })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @ApiProperty({ enum: [Role.TEACHER, Role.STUDENT] })
  @IsIn([Role.TEACHER, Role.STUDENT])
  role!: typeof Role.TEACHER | typeof Role.STUDENT;

  @ApiPropertyOptional({ format: "uuid", nullable: true })
  @IsOptional()
  @IsUUID("4")
  classId?: string | null;

  @ApiPropertyOptional({ maxLength: 100, nullable: true })
  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  subject?: string | null;
}

export class UpdateUserDto extends PartialType(OmitType(CreateUserDto, ["role"]), { skipNullProperties: false }) {}

export class ListUsersQueryDto {
  @ApiPropertyOptional({ maxLength: 100, description: "Cari nama, username, kelas atau mata pelajaran." })
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  q?: string;
}

export class CreateClassDto {
  @ApiProperty({ maxLength: 80 })
  @Transform(({ value }) => typeof value === "string" ? value.trim().replace(/\s+/g, " ").toUpperCase() : value)
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  name!: string;

  @ApiPropertyOptional({ format: "uuid", nullable: true })
  @IsOptional()
  @IsUUID("4")
  teacherId?: string | null;
}

export class UpdateClassDto extends PartialType(CreateClassDto, { skipNullProperties: false }) {}

export class CreateNewsDto {
  @ApiProperty({ maxLength: 160 })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  title!: string;

  @ApiProperty({ enum: categories })
  @IsIn(categories)
  category!: string;

  @ApiProperty({ maxLength: 4000 })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(4000)
  summary!: string;
}

export class UpdateNewsDto extends PartialType(CreateNewsDto, { skipNullProperties: false }) {}

export class CreateTaskDto {
  @ApiProperty({ maxLength: 160 })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  title!: string;

  @ApiProperty({ maxLength: 100 })
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  subject!: string;

  @ApiProperty({ format: "date" })
  @IsDateString({ strict: true })
  @Matches(datePattern)
  dueDate!: string;

  @ApiPropertyOptional({ maxLength: 4000 })
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString()
  @MaxLength(4000)
  description?: string;

  @ApiPropertyOptional({ format: "uuid", nullable: true })
  @IsOptional()
  @IsUUID("4")
  classId?: string | null;
}

export class UpdateTaskDto extends PartialType(CreateTaskDto, { skipNullProperties: false }) {}

export class SubmitDto {
  @ApiProperty({ format: "uuid" })
  @IsUUID("4")
  taskId!: string;
}

export class GradeDto {
  @ApiProperty({ minimum: 0, maximum: 100, type: Number })
  @IsInt()
  @Min(0)
  @Max(100)
  grade!: number;
}

export class AttendanceQueryDto {
  @ApiProperty({ format: "uuid" })
  @IsUUID("4")
  classId!: string;

  @ApiProperty({ format: "date" })
  @IsDateString({ strict: true })
  @Matches(datePattern)
  date!: string;
}

export class AttendanceDto extends AttendanceQueryDto {
  @ApiProperty({ enum: AttendanceStatus })
  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;
}

export class DraftDto {
  @ApiProperty({ minLength: 4, maxLength: 800 })
  @Transform(trim)
  @IsString()
  @MinLength(4)
  @MaxLength(800)
  topic!: string;

  @ApiPropertyOptional({ maxLength: 100 })
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString()
  @MaxLength(100)
  subject?: string;

  @ApiPropertyOptional({ enum: ["Dasar", "Menengah", "Lanjutan"] })
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(["Dasar", "Menengah", "Lanjutan"])
  difficulty?: string;

  @ApiPropertyOptional({ maxLength: 400 })
  @ValidateIf((_, value) => value !== undefined)
  @Transform(trim)
  @IsString()
  @MaxLength(400)
  instructions?: string;
}
