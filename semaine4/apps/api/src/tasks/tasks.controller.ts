import { Controller } from "@nestjs/common";

// TODO (jour 6) : GET /tasks, POST /tasks (ZodValidationPipe + CreateTaskSchema),
// PATCH /tasks/:id (ZodValidationPipe + UpdateTaskSchema), le tout protégé par @RequireFlag("tasks_v2")
@Controller("tasks")
export class TasksController {}
