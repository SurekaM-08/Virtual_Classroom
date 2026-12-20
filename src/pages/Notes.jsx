import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { subjects } from "../data/seed";

export default function Notes() {
  const { notes } = useApp();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("ALL");
  const sub = (c) => subjects.find((s) => s.code === c);
  const list = notes.filter(
    (n) => (filter === "ALL" || n.subject === filter) && (n.title + n.body).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <h2>Notes</h2>
      <input placeholder="🔍 Search notes..." value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips">
        {["ALL", ...subjects.map((s) => s.code)].map((c) => (
          <button key={c} className={filter === c ? "on" : ""} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      {list.length === 0 && <p>No notes found.</p>}
      {list.map((n) => (
        <div key={n.id} className="card post">
          <h3>📄 {n.title}</h3>
          <p>{n.body}</p>
          <small>
            <span className="chip" style={{ background: sub(n.subject)?.gradient }}>{n.subject}</span>{" "}
            {n.by} · {n.date} · <Link to={`/classroom/${n.subject}`}>Open class</Link>
          </small>
        </div>
      ))}
    </>
  );
}