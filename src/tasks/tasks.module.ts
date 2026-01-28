import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // 1. Import ini
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './entities/task.entity'; // 2. Import Entity Task kamu

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]), // 3. Masukkan Task ke sini
  ],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}