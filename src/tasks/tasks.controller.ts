import {
  Controller,
  Get,
  Post,
  Body,
  Delete,
  Param,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
@UseGuards(AuthGuard('jwt')) // Protects all CRUD routes
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  create(
    @Body('title') title: string,
    @Body('description') d: string,
    @Body('assignee') a: string,
  ) {
    return this.tasksService.create(title, d, a);
  }

  @Get()
  getAll() {
    return this.tasksService.findAll();
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.tasksService.delete(id);
  }
}
