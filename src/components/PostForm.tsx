import { useState } from 'react';
import { Button } from './Button';

type PostFormProps = {
  initialValues?: { title: string; body: string };
  onSubmit: (data: { title: string; body: string }) => void;
  submitLabel: string;
  loading: boolean;
};

export function PostForm({ initialValues, onSubmit, submitLabel, loading }: PostFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [body, setBody] = useState(initialValues?.body ?? '');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert('El título y el contenido son obligatorios');
      return;
    }

    onSubmit({ title: title.trim(), body: body.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <div>
        <label>Título</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />
      </div>
      <div>
        <label>Contenido</label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          disabled={loading}
        />
      </div>
      <Button type="submit" disabled={loading} color="primary">
        {loading ? 'Guardando...' : submitLabel}
      </Button>
    </form>
  );
}
