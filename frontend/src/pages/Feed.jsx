import { useEffect, useState } from 'react';
import api from '../api';
import CreatePost from '../components/CreatePost.jsx';
import PostCard from '../components/PostCard.jsx';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const { data } = await api.get('/posts');
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const updatePost = (updated) =>
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));

  return (
    <>
      <CreatePost onCreated={(p) => setPosts((prev) => [p, ...prev])} />
      {loading && <p>Loading...</p>}
      {!loading && posts.length === 0 && <p className="text-center text-muted">No posts yet.</p>}
      {posts.map((p) => (
        <PostCard key={p._id} post={p} onUpdate={updatePost} />
      ))}
    </>
  );
}
