import { Schema, model } from 'mongoose';

export interface INote {
  title: string;
  body: string;
  createdAt?: Date;
}

const NoteSchema = new Schema<INote>({
  title: { type: String, required: true },
  body: { type: String, required: true },
  createdAt: { type: Date, default: () => new Date() },
});

export const NoteModel = model<INote>('Note', NoteSchema);
