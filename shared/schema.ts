import { z } from "zod";

export const purchaseSchema = z.object({
  email: z.string().email("Email inválido"),
  name: z.string().min(2, "Nome muito curto"),
});

export type Purchase = z.infer<typeof purchaseSchema>;
