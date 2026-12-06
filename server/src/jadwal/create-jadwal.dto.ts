import { ApiProperty } from '@nestjs/swagger';
import { Matches } from 'class-validator';

export class CreateJadwalDto {
  @ApiProperty({ example: 'Senin' })
  @Matches(/\S/, { message: 'hari must be a non-blank string' })
  hari!: string;

  @ApiProperty({ example: 'Pemrograman Web' })
  @Matches(/\S/, { message: 'mataKuliah must be a non-blank string' })
  mataKuliah!: string;

  @ApiProperty({ example: '12:00-13:30' })
  @Matches(/\S/, { message: 'jam must be a non-blank string' })
  jam!: string;
}
