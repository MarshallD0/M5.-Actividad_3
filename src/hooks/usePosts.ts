import { useEffect, useMemo, useState } from 'react';
import { fetchPosts, createPost, updatePost, deletePost, type Post, type PostInput } from '../lib/api';

export function usePosts(searchTerm: string) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function reloadPosts() {
    try {
      setLoading(true);
      setError('');
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar posts');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    reloadPosts();
  }, []);

  async function createNewPost(input: PostInput) {
    try {
      setSaving(true);
      setError('');
      const nuevo = await createPost(input);
      setPosts((prev) => [...prev, nuevo]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear post');
    } finally {
      setSaving(false);
    }
  }

  async function editPost(id: number, input: PostInput) {
    try {
      setSaving(true);
      setError('');
      const actualizado = await updatePost(id, input);
      setPosts((prev) => prev.map((p) => (p.id === id ? actualizado : p)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al editar post');
    } finally {
      setSaving(false);
    }
  }

  async function removePost(id: number) {
    try {
      setSaving(true);
      setError('');
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar post');
    } finally {
      setSaving(false);
    }
  }

  const filteredPosts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return posts;

    return posts.filter((post) => post.title.toLowerCase().includes(normalized));
  }, [posts, searchTerm]);

  return {
    posts,
    filteredPosts,
    loading,
    error,
    saving,
    reloadPosts,
    createNewPost,
    editPost,
    removePost,
  };
}
