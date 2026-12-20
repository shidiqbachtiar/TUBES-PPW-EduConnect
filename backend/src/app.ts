import "dotenv/config";
import { Controller, Get, Module, ValidationPipe } from "@nestjs/common";
import { APP_FILTER, APP_GUARD } from "@nestjs/core";
import { JwtModule } from "@nestjs/jwt";
import { NestExpressApplication } from "@nestjs/platform-express";
import { ApiOperation, ApiResponse, ApiTags, DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import helmet from "helmet";
import { AcademicsService, AttendanceController, SubmissionsController, TasksController } from "./academics";
import { AiController, AiService } from "./ai";
import { AuthController, AuthService, JwtAuthGuard, Public, RolesGuard } from "./auth";
import { DatabaseFilter, PrismaService } from "./database";
import { ClassesController, NewsController, SchoolService, UsersController } from "./school";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  constructor(private readonly db: PrismaService) {}

  @Get()
  @Public()
  @ApiOperation({ summary: "Periksa ketersediaan database" })
  @ApiResponse({ status: 200, schema: { example: { status: "ok", database: "up" } } })
  @ApiResponse({ status: 503, description: "Database tidak tersedia" })
  async status() {
    await this.db.$queryRaw`SELECT 1`;
    return { status: "ok", database: "up" };
  }
}

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: () => {
        const secret = process.env.JWT_SECRET;
        const expiresIn = Number(process.env.JWT_EXPIRES_IN ?? 3600);
        if (!secret || secret.length < 32 || secret.startsWith("replace-") || !Number.isSafeInteger(expiresIn) || expiresIn < 1) {
          throw new Error("Isi JWT_SECRET acak (minimal 32 karakter) dan JWT_EXPIRES_IN dalam detik.");
        }
        return { secret, signOptions: { expiresIn, algorithm: "HS256" } };
      },
    }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 180 }]),
  ],
  controllers: [HealthController, AuthController, UsersController, ClassesController, NewsController, TasksController, SubmissionsController, AttendanceController, AiController],
  providers: [
    PrismaService, AuthService, SchoolService, AcademicsService, AiService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    { provide: APP_FILTER, useClass: DatabaseFilter },
  ],
})
export class AppModule {}

export function configureApp(app: NestExpressApplication) {
  app.setGlobalPrefix("api");
  app.use(helmet({
    contentSecurityPolicy: { directives: { scriptSrc: ["'self'"], upgradeInsecureRequests: null } },
  }));
  if (process.env.RENDER === "true") app.set("trust proxy", 1);
  app.enableCors({
    origin: [process.env.FRONTEND_URL ?? "http://localhost:5173"],
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  });
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }));
  const config = new DocumentBuilder().setTitle("EduConnect API").setVersion("2.0").addBearerAuth().build();
  SwaggerModule.setup("api/docs", app, () => SwaggerModule.createDocument(app, config));
}
