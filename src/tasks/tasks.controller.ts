import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './task.entity';
import { TasksService } from './tasks.service';
import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';

@Controller('tasks')
export class TasksController {
    constructor(
        private tasksService: TasksService
    ) { }
    // @Get()
    // getAllTask(): Task[] {
    //     return this.tasksService.getAllTask();
    // }

    @Get('/:id')
    getTaskById(@Param('id') id: string): Promise<Task> {
        return this.tasksService.getTaskById(id)
    }



    @Post()
    createTask(
        @Body() createTaskDto: CreateTaskDto
    ): Promise<Task> {
        return this.tasksService.createTask(createTaskDto);
    }
    // @Delete('/:id')
    // deleteTask(@Param('id') id: string): Task | undefined{
    //     return this.tasksService.deleteTaskById(id)
    // }

}
