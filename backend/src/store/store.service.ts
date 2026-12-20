import { Injectable } from '@nestjs/common';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export type Prioritas = 'low' | 'medium' | 'high';

export interface User {
  id: string;
  username: string;
  passwordHash: string;
}

export interface Task {
  id: string;
  userId: string;
  judul: string;
  deskripsi: string;
  prioritas: Prioritas;
  dibuatPada: string;
}

interface Data {
  users: User[];
  tasks: Task[];
}

@Injectable()
export class StoreService {
  private readonly file = resolve(process.env.DATA_FILE ?? 'data/db.json');
  private data: Data = this.load();

  get users(): User[] {
    return this.data.users;
  }

  get tasks(): Task[] {
    return this.data.tasks;
  }

  save(): void {
    mkdirSync(dirname(this.file), { recursive: true });
    writeFileSync(this.file, JSON.stringify(this.data, null, 2));
  }

  private load(): Data {
    if (!existsSync(this.file)) {
      return { users: [], tasks: [] };
    }
    return JSON.parse(readFileSync(this.file, 'utf8')) as Data;
  }
}
