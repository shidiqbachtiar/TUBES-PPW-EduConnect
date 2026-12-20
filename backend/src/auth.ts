import { Body, CanActivate, Controller, ExecutionContext, ForbiddenException, Get, HttpCode, Injectable, Post, Req, SetMetadata, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { ApiBearerAuth, ApiOperation, ApiProperty, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { Prisma, Role } from "./generated/prisma/client";
import bcrypt from "bcrypt";
import type { Request } from "express";
import { PrismaService } from "./database";
import { LoginDto } from "./dto";

export const publicUser = {
  id: true, username: true, name: true, role: true, subject: true, classId: true,
  class: { select: { id: true, name: true } },
} satisfies Prisma.UserSelect;
export type Profile = Prisma.UserGetPayload<{ select: typeof publicUser }>;
export type AuthRequest = Request & { user: Profile };
export const Public = () => SetMetadata("public", true);
export const Roles = (...roles: Role[]) => SetMetadata("roles", roles);

export class ProfileResponse {
  @ApiProperty() id!: string;
  @ApiProperty() username!: string;
  @ApiProperty() name!: string;
  @ApiProperty({ enum: Role }) role!: Role;
  @ApiProperty({ type: String, nullable: true }) subject!: string | null;
  @ApiProperty({ type: String, nullable: true }) classId!: string | null;
  @ApiProperty({ type: "object", nullable: true, properties: { id: { type: "string" }, name: { type: "string" } } })
  class!: Profile["class"];
}

class LoginResponse {
  @ApiProperty() accessToken!: string;
  @ApiProperty({ type: ProfileResponse }) user!: ProfileResponse;
}

@Injectable()
export class AuthService {
  private readonly dummyHash = bcrypt.hash("educonnect-dummy-password", 12);

  constructor(private readonly db: PrismaService, private readonly jwt: JwtService) {}

  async login(dto: LoginDto) {
    const record = await this.db.user.findUnique({
      where: { username: dto.username },
      select: { ...publicUser, passwordHash: true },
    });
    const valid = await bcrypt.compare(dto.password, record?.passwordHash ?? await this.dummyHash);
    if (!record || !valid || Buffer.byteLength(dto.password) > 72) {
      throw new UnauthorizedException("Username atau password tidak sesuai.");
    }
    const { passwordHash, ...user } = record;
    return { accessToken: await this.jwt.signAsync({ sub: user.id }), user };
  }

  async authenticate(authorization?: string) {
    const token = authorization?.match(/^Bearer ([^\s]+)$/i)?.[1];
    if (!token) throw new UnauthorizedException("Silakan masuk terlebih dahulu.");
    let sub: string;
    try {
      ({ sub } = await this.jwt.verifyAsync<{ sub: string }>(token, { algorithms: ["HS256"] }));
      if (!sub) throw new Error();
    } catch {
      throw new UnauthorizedException("Sesi tidak valid atau sudah berakhir.");
    }
    const user = await this.db.user.findUnique({ where: { id: sub }, select: publicUser });
    if (!user) throw new UnauthorizedException("Akun tidak tersedia.");
    return user;
  }
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext) {
    if (this.reflector.getAllAndOverride<boolean>("public", [context.getHandler(), context.getClass()])) return true;
    const request = context.switchToHttp().getRequest<AuthRequest>();
    request.user = await this.auth.authenticate(request.headers.authorization);
    return true;
  }
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext) {
    const roles = this.reflector.getAllAndOverride<Role[]>("roles", [context.getHandler(), context.getClass()]);
    if (roles && !roles.includes(context.switchToHttp().getRequest<AuthRequest>().user?.role)) {
      throw new ForbiddenException("Peran ini tidak memiliki akses.");
    }
    return true;
  }
}

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("login")
  @Public()
  @Throttle({ default: { limit: 8, ttl: 60_000 } })
  @HttpCode(200)
  @ApiOperation({ summary: "Masuk dengan username dan password" })
  @ApiResponse({ status: 200, type: LoginResponse })
  @ApiResponse({ status: 400, description: "Input tidak valid" })
  @ApiResponse({ status: 401, description: "Kredensial salah" })
  @ApiResponse({ status: 429, description: "Batas percobaan login tercapai" })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @Get("me")
  @ApiBearerAuth()
  @ApiOperation({ summary: "Baca profil sesi" })
  @ApiResponse({ status: 200, type: ProfileResponse })
  @ApiResponse({ status: 401, description: "Token hilang atau tidak valid" })
  me(@Req() request: AuthRequest) {
    return request.user;
  }
}

