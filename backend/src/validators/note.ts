import { z } from 'zod';

export const createNoteSchema = z.object({
  title: z.string().min(1, 'Title is required').max(120),
  body: z.string().min(1, 'Body is required').max(5000),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
