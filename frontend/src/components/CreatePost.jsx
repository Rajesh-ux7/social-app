import { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import api from '../api';

export default function CreatePost({ onCreated }) {
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (!text.trim() && !image) {
      setErr('Add some text or an image');
      return;
    }
    setBusy(true);
    try {
      const { data } = await api.post('/posts', { text, image });
      onCreated(data);
      setText('');
      setImage('');
      e.target.reset();
    } catch (e) {
      setErr(e.response?.data?.message || 'Failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="post-card">
      <Card.Body>
        <Form onSubmit={submit}>
          {err && <Alert variant="danger">{err}</Alert>}
          <Form.Control
            as="textarea"
            rows={2}
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="d-flex justify-content-between align-items-center mt-2">
            <Form.Control type="file" accept="image/*" onChange={handleFile} style={{ maxWidth: 260 }} />
            <Button type="submit" disabled={busy}>
              {busy ? 'Posting...' : 'Post'}
            </Button>
          </div>
          {image && <img src={image} alt="preview" className="post-image" />}
        </Form>
      </Card.Body>
    </Card>
  );
}
