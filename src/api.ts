import type { Note } from './types';

const BASE = 'http://localhost:7070/notes';

export async function getNotes(): Promise<Note[]> {
  const res = await fetch(BASE);
  if (!res.ok) throw new Error('Failed to load notes: ' + res.status);
  return res.json();
}

export async function postNote(content: string): Promise<void> {
  const payload = { id: 0, content };
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error('POST failed: ' + res.status + ' ' + txt);
  }

  return;
}

export async function deleteNote(id: number): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });
  if (res.status === 204) return;
  const txt = await res.text();
  throw new Error('DELETE failed: ' + res.status + ' ' + txt);
}
