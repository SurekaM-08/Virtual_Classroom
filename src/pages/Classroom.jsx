import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { subjects } from "../data/seed";

export default function Classroom() {
  const { code } = useParams();
  const { user, notes, addNote } = useApp();
  const subject = subjects.find((s) => s.code === code);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  if (!subject) return <p>Class not found. <Link to="/">Back</Link></p>;

  const canPost = user.role === "faculty" && user.subject === code;
  const list = notes.filter((n) => n.subject === code);

  const post = () => {
    if (!title.trim()) return;
    addNote({ subject: code, title, body, by: user.name });
    setTitle(""); setBody("");
  };

  return (
    <>
      <div className="banner" style={{ background: subject.gradient }}>
        <h2>{subject.name}</h2>
        <p>{subject.faculty}</p>
      </div>
      {canPost && (
        <div className="card">
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea placeholder="Notes / announcement / assignment" rows="3" value={body} onChange={(e) => setBody(e.target.value)} />
          <button className="primary" onClick={post}>Post</button>
        </div>
      )}
      {list.length === 0 && <p>No posts yet.</p>}
      {list.map((n) => (
        <div key={n.id} className="card post">
          <h3>📄 {n.title}</h3>
          <p>{n.body}</p>
          <small>{n.by} · {n.date}</small>
        </div>
      ))}
    </>
  );
}