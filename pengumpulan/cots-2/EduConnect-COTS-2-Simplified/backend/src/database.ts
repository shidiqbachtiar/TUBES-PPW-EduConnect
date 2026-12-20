import { ArgumentsHost, Catch, ExceptionFilter, Injectable, Logger, OnModuleDestroy } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import type { Response } from "express";
import { Prisma, PrismaClient } from "./generated/prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("Isi DATABASE_URL pada konfigurasi backend.");
    super({ adapter: new PrismaPg({ connectionString }) });
  }

  onModuleDestroy() {
    return this.$disconnect();
  }
}

const databaseErrors: Partial<Record<string, [number, string]>> = {
  P2002: [409, "Data unik sudah digunakan."],
  P2003: [409, "Data masih terkait dengan rekam akademik atau relasinya sudah berubah."],
  P2025: [404, "Data tidak ditemukan."],
  P2034: [409, "Data berubah bersamaan. Muat ulang dan coba lagi."],
};

@Catch(Prisma.PrismaClientKnownRequestError, Prisma.PrismaClientInitializationError)
export class DatabaseFilter implements ExceptionFilter {
  private readonly logger = new Logger(DatabaseFilter.name);

  catch(error: Prisma.PrismaClientKnownRequestError | Prisma.PrismaClientInitializationError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const known = error instanceof Prisma.PrismaClientKnownRequestError
      ? databaseErrors[error.code]
      : undefined;
    if (!known) this.logger.error("Operasi PostgreSQL gagal.");
    const [statusCode, message] = known ?? [503, "Basis data sementara tidak tersedia."];
    response.status(statusCode).json({ statusCode, message });
  }
}
