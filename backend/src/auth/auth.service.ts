import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'node:crypto';
import { StoreService } from '../store/store.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

export interface JwtPayload {
  sub: string;
  username: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly store: StoreService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const username = dto.username.toLowerCase();
    if (this.store.users.some((u) => u.username === username)) {
      throw new ConflictException('Username sudah dipakai');
    }
    const user = {
      id: randomUUID(),
      username,
      passwordHash: await bcrypt.hash(dto.password, 10),
    };
    this.store.users.push(user);
    this.store.save();
    return { id: user.id, username: user.username };
  }

  async login(dto: LoginDto) {
    const user = this.store.users.find(
      (u) => u.username === dto.username.toLowerCase(),
    );
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Username atau password salah');
    }
    const payload: JwtPayload = { sub: user.id, username: user.username };
    return {
      access_token: await this.jwt.signAsync(payload),
      user: { id: user.id, username: user.username },
    };
  }
}
