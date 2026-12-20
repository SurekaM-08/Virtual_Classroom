import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Announcements() {
  const { user, announcements, addAnnouncement } = useApp();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const post = () => {
    if (!title.trim()) return;
    addAnnouncement({ title, body, by: user.name });
    setTitle(""); setBody("");
  };

  return (
    <>
      <h2>Announcements</h2>
      {user.role === "faculty" && (
        <div className="card">
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea rows="2" placeholder="Message" value={body} onChange={(e) => setBody(e.target.value)} />
          <button className="primary" onClick={post}>Post Announcement</button>
        </div>
      )}
      {announcements.map((a) => (
        <div key={a.id} className="card post">
          <h3>📢 {a.title}</h3>
          <p>{a.body}</p>
          <small>{a.by} · {a.date}</small>
        </div>
      ))}
    </>
  );
}