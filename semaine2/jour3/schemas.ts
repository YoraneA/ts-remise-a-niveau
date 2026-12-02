import {z} from "zod";

// TODO : email (trim, lowercase, email), age (entier >= 18), role (admin | editor | viewer)
export const CreateUserSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  age: z.int().min(18),
  role: z.enum(["admin", "editor", "viewer"]),
});

// TODO : password (min 8) + confirm, refine -> erreur sur "confirm"
export const PasswordForm = z.object({
  password: z.string().min(8),
  confirm: z.string().min(8),
}).refine(
  passwordForm => passwordForm.password === passwordForm.confirm,
  {
    error: "Passwords do not match",
    path: ["confirm"],
  }
);

// TODO : z.discriminatedUnion("status", [...]) : pending | paid (paidAt: z.coerce.date()) | failed (reason)
export const Payment = z.discriminatedUnion(
  "status",
  [
    z.object({ status: z.literal("pending") }),
    z.object({ status: z.literal("paid"), paidAt: z.coerce.date() }),
    z.object({ status: z.literal("failed"), reason: z.string() }),
  ]
)

// TODO : types dérivés avec z.infer (pas d'interface écrite à la main)
export type CreateUserSchema = z.infer<typeof CreateUserSchema>;
export type PasswordForm = z.infer<typeof PasswordForm>;
export type Payment = z.infer<typeof Payment>;