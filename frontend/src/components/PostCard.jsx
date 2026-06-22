import { useState } from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import api from '../api';
import { useAuth } from '../AuthContext.jsx';

export default function PostCard({ post, onUpdate }) {
  const { user } = useAuth();
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);

  const liked = post.likes?.some((l) => l.user === user?.id || l.user?._id === user?.id);

  const toggleLike = async () => {
    const { data } = await api.post(`/posts/${post._id}/like`);
    onUpdate(data);
  };

  const addComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    const { data } = await api.post(`/posts/${post._id}/comment`, { text: comment });
    onUpdate(data);
    setComment('');
    setShowComments(true);
  };

  const initial = (post.username || '?').charAt(0).toUpperCase();

  return (
    <Card className="post-card">
      <Card.Body>
        <div className="d-flex align-items-center mb-2">
          <div className="avatar me-2">{initial}</div>
          <div>
            <strong>{post.username}</strong>
            <div className="text-muted" style={{ fontSize: 12 }}>
              {new Date(post.createdAt).toLocaleString()}
            </div>
          </div>
        </div>

        {post.text && <p style={{ whiteSpace: 'pre-wrap' }}>{post.text}</p>}
        {post.image && <img src={post.image} alt="" className="post-image" />}

        <div className="action-bar">
          <button className="action-btn" onClick={toggleLike}>
            {liked ? '♥' : '♡'} {post.likes?.length || 0} Like{post.likes?.length === 1 ? '' : 's'}
          </button>
          <button className="action-btn" onClick={() => setShowComments((v) => !v)}>
            💬 {post.comments?.length || 0} Comment{post.comments?.length === 1 ? '' : 's'}
          </button>
        </div>

        {post.likes?.length > 0 && (
          <div className="text-muted" style={{ fontSize: 13 }}>
            Liked by: {post.likes.map((l) => l.username).join(', ')}
          </div>
        )}

        {showComments && (
          <div className="mt-2">
            {post.comments?.map((c) => (
              <div key={c._id} className="comment">
                <strong>{c.username}</strong> {c.text}
              </div>
            ))}
          </div>
        )}

        <Form onSubmit={addComment} className="d-flex gap-2 mt-2">
          <Form.Control
            size="sm"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button size="sm" type="submit" variant="outline-primary">Send</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
