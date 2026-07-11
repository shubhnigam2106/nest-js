import { TaskRepository } from './task.repository';
import { CreateTaskDto } from './dto/create-task.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Modes, } from './tasks.model';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
    constructor(
        private taskRepository: TaskRepository
    ) {}


    async getTaskById(id: string): Promise<Task> {
        const found = await this.taskRepository.findOne({
            where: {
                id: id
            }
        });
        if (!found) {
            throw new NotFoundException(`Task with id "${id}" not found`)
        }
        return found
    }

    async createTask(createTask: CreateTaskDto): Promise<Task> {
        return this.taskRepository.createTask(createTask)

    }

}