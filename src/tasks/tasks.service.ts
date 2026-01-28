import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  // 1. Membuat Task baru langsung ke PostgreSQL
  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const newTask = this.taskRepository.create(createTaskDto);
    return await this.taskRepository.save(newTask);
  }

  // 2. Mengambil semua data dari PostgreSQL
  async findAllTasks(): Promise<Task[]> {
    return await this.taskRepository.find();
  }

  // 3. Menghapus data dari PostgreSQL berdasarkan ID
  async removeTask(id: string): Promise<{ message: string }> {
    const result = await this.taskRepository.delete(id);

    // Jika tidak ada data yang terhapus (ID tidak ditemukan)
    if (result.affected === 0) {
      throw new NotFoundException(`Task dengan ID "${id}" tidak ditemukan`);
    }

    return { message: `Task dengan id: ${id} berhasil dihapus` };
  }

  // 4. Update status task di PostgreSQL
  async updateTaskStatus(id: string, status: string): Promise<Task> {
    const task = await this.taskRepository.findOneBy({ id });

    if (!task) {
      throw new NotFoundException(`Task dengan ID "${id}" tidak ditemukan`);
    }

    task.status = status;
    return await this.taskRepository.save(task);
  }
}