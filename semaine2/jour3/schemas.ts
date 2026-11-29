import { z } from "zod";

// TODO : email (trim, lowercase, email), age (entier >= 18), role (admin | editor | viewer)
export const CreateUserSchema = z.never();

// TODO : password (min 8) + confirm, refine -> erreur sur "confirm"
export const PasswordForm = z.never();

// TODO : z.discriminatedUnion("status", [...]) : pending | paid (paidAt: z.coerce.date()) | failed (reason)
export const Payment = z.never();

// TODO : types dérivés avec z.infer (pas d'interface écrite à la main)
