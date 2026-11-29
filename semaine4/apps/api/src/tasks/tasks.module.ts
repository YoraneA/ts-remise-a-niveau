import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { FlagsModule } from "../flags/flags.module";
import { Task } from "./task.entity";
import { TasksController } from "./tasks.controller";
import { TasksService } from "./tasks.service";

@Module({
  imports: [TypeOrmModule.forFeature([Task]), FlagsModule],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
