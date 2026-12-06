import {
  BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Post, Query,
} from '@nestjs/common';
import { CreateJadwalDto } from './create-jadwal.dto';
import { PrismaService } from './prisma.service';

const scheduleFields = { hari: true, mataKuliah: true, jam: true };
const optionalInt = new ParseIntPipe({ optional: true });
const maxPrismaInt = 2_147_483_647;

@Controller('api/jadwal')
export class JadwalController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  findAll(
    @Query('page', optionalInt) page?: number,
    @Query('limit', optionalInt) limit?: number,
  ) {
    const take = limit ?? 10;
    const skip = ((page ?? 1) - 1) * take;
    if (take < 1 || take > maxPrismaInt || skip < 0 || skip > maxPrismaInt) {
      throw new BadRequestException('page and limit must be positive integers within the pagination range');
    }

    return this.prisma.jadwal.findMany({
      select: scheduleFields,
      orderBy: { id: 'asc' },
      ...(page === undefined && limit === undefined ? {} : { skip, take }),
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
