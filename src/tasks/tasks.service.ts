import { Injectable, NotFoundException } from '@nestjs/common';
import { Task, TaskStatus, TaskPriority } from './task.model';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];

  create(title: string, description: string, assignee: string): Task {
    const task: Task = {
      id: Math.random().toString(36).substring(7),
      title,
      description,
      assignee,
      status: TaskStatus.OPEN,
      priority: TaskPriority.LOW,
    };
    this.tasks.push(task);
    return task;
  }

  findAll(): Task[] {
    return this.tasks;
  }

  delete(id: string): void {
    const found = this.tasks.findIndex((t) => t.id === id);
    if (found === -1) throw new NotFoundException();
    this.tasks.splice(found, 1);
  }
}
