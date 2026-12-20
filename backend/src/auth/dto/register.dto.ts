import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(3)
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9_.]+$/, {
    message: 'username hanya boleh berisi huruf, angka, titik, dan garis bawah',
  })
  username: string;

  @IsString()
  @MinLength(6)
  @MaxLength(100)
  password: string;
}
