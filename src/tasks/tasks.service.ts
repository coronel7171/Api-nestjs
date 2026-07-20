import { Delete, Injectable, NotFoundException, Patch, Post, Put } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task-dto';
import { UpdateTaskDto } from './dto/update-task-dto';

export interface User {
  name: string;
  age: number;
}

@Injectable()
export class TasksService {
  private tasks: any[] = [];
  getTasks(): User {
    return { name: 'John Doe', age: 30 };
  }

  getTask(id: number) {
    const taskFound = this.tasks.find((task) => task.id === id);
    if (!taskFound) {
      return  new NotFoundException('No se encontró la tarea');
    }
    return taskFound;
  }
  createTask(task: CreateTaskDto) {
    console.log(task);
    this.tasks.push({
      ...task,
      id: this.tasks.length + 1,
    });
    return task;
  }

  updateTask(task: UpdateTaskDto) {
    console.log(task);
    return 'Task updated successfully';
  }

  deleteTask() {
    return 'Task deleted successfully';
  }

  updateTaskStatus() {
    return 'Task status updated successfully';
  }
}
