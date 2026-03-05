import { useMemo, useState } from 'react';
import SearchBar from './components/SearchBar';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import { PostForm } from './components/PostForm';
import { useComments } from './hooks/useComments';
import { usePosts } from './hooks/usePosts';
import type { Post } from './lib/api';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const { filteredPosts, posts, loading, error, saving, createNewPost, editPost, removePost } = usePosts(searchTerm);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const { comments, loading: commentsLoading, error: commentsError } = useComments(selectedPost?.id ?? null);

  const stats = useMemo(() => {
    return {
      totalPosts: posts.length,
      filteredPosts: filteredPosts.length,
      selectedPostId: selectedPost?.id ?? 'Ninguno',
    };
  }, [posts.length, filteredPosts.length, selectedPost]);

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Practica React + TypeScript</p>
        <h1>Explorador de publicaciones</h1>
        <p>
          Consume una API publica con <code>fetch</code>, usa <code>useEffect</code> para cargar datos,
          filtra resultados con un formulario controlado y muestra comentarios de forma asincrona.
        </p>
      </header>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total de posts</span>
          <strong>{stats.totalPosts}</strong>
        </article>
        <article className="stat-card">
          <span>Posts filtrados</span>
          <strong>{stats.filteredPosts}</strong>
        </article>
        <article className="stat-card">
          <span>Post seleccionado</span>
          <strong>{stats.selectedPostId}</strong>
        </article>
      </section>

      <h2>Crear nueva publicación</h2>
      {error && <p className="error-text">{error}</p>}
      {saving && <p>Guardando cambios...</p>}
      <PostForm
        onSubmit={(data) => createNewPost({ ...data, userId: 1 })}
        submitLabel="Crear"
        loading={saving}
      />

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <section className="layout">
        <PostList
          posts={filteredPosts}
          selectedPostId={selectedPost?.id ?? null}
          onSelectPost={setSelectedPost}
          loading={loading}
          error={error}
          onDelete={(id) => {
            if (window.confirm('¿Seguro que quieres eliminar este post?')) {
              removePost(id);
              if (selectedPost?.id === id) {
                setSelectedPost(null);
                setEditingPost(null);
              }
            }
          }}
        />
        <PostDetail
          post={selectedPost}
          comments={comments}
          commentsLoading={commentsLoading}
          commentsError={commentsError}
          onEdit={(post) => setEditingPost(post)}
          editingPost={editingPost}
          saving={saving}
          onSubmitEdit={(data) => {
            if (editingPost) {
              editPost(editingPost.id, { ...data, userId: editingPost.userId });
              setEditingPost(null);
            }
          }}
          onCancelEdit={() => setEditingPost(null)}
        />
      </section>
    </main>
  );
}
