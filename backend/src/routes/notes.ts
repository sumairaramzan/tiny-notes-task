import { Router } from 'express';
import { NoteModel } from '../models/Note';
import { createNoteSchema } from '../validators/note';

const router = Router();

// Create note
router.post('/', async (req, res) => {
  try {
    const parsed = createNoteSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.format() });
    }
    const note = await NoteModel.create(parsed.data);
    return res.status(201).json(note);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// List notes
router.get('/', async (_req, res) => {
  try {
    const notes = await NoteModel.find().sort({ createdAt: -1 }).limit(100).lean();
    return res.json(notes);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

export default router;
