import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateJadwalDto } from './create-jadwal.dto';

@Controller('api/jadwal')
export class JadwalController {
  private readonly entries: CreateJadwalDto[] = [];

  @Get()
  findAll() {
    return this.entries;
  }

  @Get(':hari')
  findByDay(@Param('hari') hari: string) {
    const day = hari.toLowerCase();
    return this.entries.filter((entry) => entry.hari.toLowerCase() === day);
  }

  @Post()
  create(@Body() entry: CreateJadwalDto) {
    this.entries.push(entry);
    return entry;
  }
}
