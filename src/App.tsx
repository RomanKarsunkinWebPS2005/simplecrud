import { useEffect, useState } from 'react';
import './index.css';
import type { Note } from './types';
import { getNotes, postNote, deleteNote } from './api';
import { NoteCard } from './NoteCard';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');

  async function load() {
    setLoading(true);
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      console.error(err);
      alert('Не удалось загрузить заметки. Проверьте сервер.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd() {
    const text = content.trim();
    if (!text) {
      alert('Введите текст заметки');
      return;
    }
    try {
      await postNote(text); // отправляем {id:0, content}
      setContent('');
      await load(); // после POST делаем GET
    } catch (err) {
      console.error(err);
      alert('Не удалось добавить заметку');
    }
  }

  async function handleDelete(id: number) {
    if (!confirm(`Удалить заметку #${id}?`)) return;
    try {
      await deleteNote(id);
      await load(); // после DELETE делаем GET
    } catch (err) {
      console.error(err);
      alert('Не удалось удалить заметку');
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        Notes
        <button
          onClick={load}
          title="Обновить (GET)"
          style={{
            width: 36, height: 36, borderRadius: '50%', border: '2px solid #6c6',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', background: '#fff'
          }}
        >
          ↺
        </button>
      </h1>

      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {loading ? <div>Загрузка...</div> : notes.length === 0 ? <div style={{ color: '#666' }}>Пока нет заметок</div> :
          notes.map(n => <NoteCard key={n.id} note={n} onDelete={handleDelete} />)
        }
      </div>

      <div style={{ marginTop: 28, maxWidth: 700 }}>
        <label style={{ display: 'block', marginBottom: 6 }}>New Note</label>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Введите текст заметки..."
          style={{ width: '100%', height: 90, boxSizing: 'border-box', padding: 10, border: '2px solid #222', resize: 'vertical' }}
        />
        <div>
          <button
            onClick={handleAdd}
            title="Добавить"
            style={{
              marginTop: 8, width: 46, height: 46, borderRadius: '50%', border: '2px solid #222',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', float: 'right'
            }}
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
