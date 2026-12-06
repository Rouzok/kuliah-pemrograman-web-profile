import { Module } from '@nestjs/common';
import { JadwalController } from './jadwal.controller';

@Module({ controllers: [JadwalController] })
export class JadwalModule {}
