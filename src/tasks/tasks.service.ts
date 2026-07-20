import { Delete, Injectable, Patch, Post, Put } from '@nestjs/common';

export interface User {
  name: string;
  age: number;
}

@Injectable()
export class TasksService {

    private tasks: any[] = []
  getTasks(): User {
    return { name: 'John Doe', age: 30 };
  }

  getTask(id: number) {
    return this.tasks.find(task => task.id === id);
  }
  createTask(task: any) {
    console.log(task);
    this.tasks.push({ 
        ...task,
        id: this.tasks.length + 1,

     });
    return task;
  }

  
  updateTask() {
    return 'Task updated successfully';
  }

  
  deleteTask() {
    return 'Task deleted successfully';
  }

  
  updateTaskStatus() {
    return 'Task status updated successfully';
  }
}
