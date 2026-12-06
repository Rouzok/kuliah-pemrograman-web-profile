import { Module } from '@nestjs/common';
import { JadwalController } from './jadwal.controller';
import { PrismaService } from './prisma.service';

@Module({ controllers: [JadwalController], providers: [PrismaService] })
export class JadwalModule {}
