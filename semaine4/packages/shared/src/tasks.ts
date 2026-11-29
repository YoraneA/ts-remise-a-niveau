import { z } from "zod";

// TODO (jour 5) : TaskStatus = z.enum(["todo", "doing", "done"])
export const TaskStatus = z.never();

// TODO (jour 5) : title (trim, 1 à 120 caractères), dueDate (z.coerce.date(), optionnelle)
// puis : refine -> dueDate ne peut pas être dans le passé (message lisible, sur le champ dueDate)
export const CreateTaskSchema = z.never();

// TODO (jour 5) : { status: TaskStatus }
export const UpdateTaskSchema = z.never();

// TODO : types dérivés (z.infer) : TaskStatus, CreateTask, UpdateTask
