import { z } from "zod";

// TODO : { name: string (trim, min 2), price: number > 0 }
export const CreateProductSchema = z.object({});

export type CreateProductDto = z.infer<typeof CreateProductSchema>;
