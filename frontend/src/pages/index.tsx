import React, { useEffect, useState } from 'react';
import type { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const createNoteSchema = z.object({
  title: z.string().min(1, 'Title is required').max(120),
  body: z.string().min(1, 'Body is required').max(5000),
});

type CreateNoteInput = z.infer<typeof createNoteSchema>;

type Note = {
  _id: string;
  title: string;
  body: string;
  createdAt: string;
};

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

const Home: NextPage = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateNoteInput>({ resolver: zodResolver(createNoteSchema) });

  async function fetchNotes() {
    try {
      const res = await fetch(`${API}/notes`);
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  const onSubmit = async (data: CreateNoteInput) => {
    try {
      const res = await fetch(`${API}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json();
        console.error('Create failed', body);
        return;
      }
      const created = await res.json();
      setNotes((prev) => [created, ...prev]);
      reset();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Tiny Notes</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 mb-6">
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            {...register('title')}
            className="mt-1 block w-full rounded-md border px-3 py-2"
            placeholder="Short title"
          />
          {errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Body</label>
          <textarea
            {...register('body')}
            rows={4}
            className="mt-1 block w-full rounded-md border px-3 py-2"
            placeholder="Write your note"
          />
          {errors.body && <p className="text-sm text-red-600">{errors.body.message}</p>}
        </div>

        <div>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-60"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Add Note'}
          </button>
        </div>
      </form>

      <section>
        <h2 className="text-lg font-medium mb-2">Notes</h2>
        <div className="space-y-3">
          {notes.length === 0 && <p className="text-gray-600">No notes yet</p>}
          {notes.map((n) => (
            <div key={n._id} className="rounded border p-3 bg-white">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold">{n.title}</h3>
                <small className="text-xs text-gray-500">{new Date(n.createdAt).toLocaleString()}</small>
              </div>
              <p className="mt-2 text-sm whitespace-pre-wrap">{n.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
