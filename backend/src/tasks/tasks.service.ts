import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { StoreService, type Task } from '../store/store.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';

@Injectable()
export class TasksService {
  constructor(private readonly store: StoreService) {}

  findAll(userId: string): Task[] {
    return this.store.tasks.filter((t) => t.userId === userId);
  }

  create(userId: string, dto: CreateTaskDto): Task {
    const task: Task = {
      id: randomUUID(),
      userId,
      judul: dto.judul.trim(),
      deskripsi: dto.deskripsi?.trim() ?? '',
      prioritas: dto.prioritas ?? 'medium',
      dibuatPada: new Date().toISOString(),
    };
    this.store.tasks.push(task);
    this.store.save();
    return task;
  }

  remove(userId: string, id: string): Task {
    const index = this.store.tasks.findIndex(
      (t) => t.id === id && t.userId === userId,
    );
    if (index === -1) {
      throw new NotFoundException(`Task dengan id ${id} tidak ditemukan`);
    }
    const [task] = this.store.tasks.splice(index, 1);
    this.store.save();
    return task;
  }
}
