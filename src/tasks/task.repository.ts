import { DataSource, Repository } from "typeorm";
import { Task } from './task.entity';
import { Injectable } from "@nestjs/common";
import { Modes } from "./tasks.model";
import { CreateTaskDto } from "./dto/create-task.dto";

@Injectable()
export class TaskRepository extends Repository<Task> {
    constructor(dataSource: DataSource) {

        super(
            Task,
            dataSource.createEntityManager()
        );

    }
    async createTask(createTask: CreateTaskDto): Promise<Task> {
        const { title, description } = createTask;
        const task = this.create({
            title, description, status: Modes.OPEN,
        })
        await this.save(task);
        return task;
    }
}