import { z } from "zod";

export const taskCreateSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(5000).optional(),
  category: z.string().trim().max(80).optional(),
  priority: z.enum(["High", "Medium", "Low"]).optional(),
  status: z.enum(["Pending", "In Progress", "Completed"]).optional(),
  dueDate: z.coerce.date().optional(),
  estimatedMinutes: z.number().int().min(1).max(10080).optional(),
  parentTaskId: z.string().regex(/^[a-f\d]{24}$/i).nullable().optional()
});
