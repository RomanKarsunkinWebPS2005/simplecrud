import React from 'react';
import type { Note } from './types';

type Props = {
  note: Note;
  onDelete: (id: number) => void;
};

export const NoteCard: React.FC<Props> = ({ note, onDelete }) => {
  return (
    <div style={{
      width: 300,
      minHeight: 120,
      border: '2px solid #222',
      padding: 18,
      position: 'relative',
      boxSizing: 'border-box',
      background: '#fff',
      marginBottom: 12
    }}>
      <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{note.content}</div>
      <button
        onClick={() => onDelete(note.id)}
        title="Удалить"
        style={{
          position: 'absolute',
          top: -12,
          right: -12,
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '2px solid #c33',
          background: '#fff',
          color: '#c33',
          cursor: 'pointer',
          fontWeight: 'bold'
        }}
      >
        ×
      </button>
    </div>
  );
};
