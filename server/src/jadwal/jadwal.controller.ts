import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateJadwalDto } from './create-jadwal.dto';
import { PrismaService } from './prisma.service';

const scheduleFields = { hari: true, mataKuliah: true, jam: true };

@Controller('api/jadwal')
export class JadwalController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll() {
    return this.prisma.jadwal.findMany({
      select: scheduleFields,
      orderBy: { id: 'asc' },
    });
  }

  @Get(':hari')
  findByDay(@Param('hari') hari: string) {
    const day = hari.replace(/[\\%_]/g, '\\$&');

    return this.prisma.jadwal.findMany({
      where: { hari: { equals: day, mode: 'insensitive' } },
      select: scheduleFields,
      orderBy: { id: 'asc' },
    });
  }

  @Post()
  create(@Body() entry: CreateJadwalDto) {
    return this.prisma.jadwal.create({ data: entry, select: scheduleFields });
  }
}
