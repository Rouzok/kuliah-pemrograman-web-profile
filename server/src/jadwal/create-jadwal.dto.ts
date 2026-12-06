import { Matches } from 'class-validator';

export class CreateJadwalDto {
  @Matches(/\S/, { message: 'hari must be a non-blank string' })
  hari!: string;

  @Matches(/\S/, { message: 'mataKuliah must be a non-blank string' })
  mataKuliah!: string;

  @Matches(/\S/, { message: 'jam must be a non-blank string' })
  jam!: string;
}
