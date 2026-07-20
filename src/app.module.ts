import { Module } from '@nestjs/common';
import {TasksModule} from './tasks/tasks.module';
import { ProjectsModule } from './projects/projects.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { Users2Module } from './users2/users2.module';


@Module({
  imports: [TasksModule, ProjectsModule, AuthModule, UsersModule, Users2Module],
  
})
export class AppModule {}
