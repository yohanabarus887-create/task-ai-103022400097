import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import type { Prioritas } from '../../store/store.service.js';

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  judul: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  deskripsi?: string;

  @IsOptional()
  @IsIn(['low', 'medium', 'high'], {
    message: 'prioritas harus low, medium, atau high',
  })
  prioritas?: Prioritas;
}
