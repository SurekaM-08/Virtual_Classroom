import { useState } from "react";
import { useApp } from "../context/AppContext";
import { subjects } from "../data/seed";

export default function Assignments() {
  const { user, assignments, addAssignment } = useApp();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [due, setDue] = useState("");
  const todayStr = new Date().toISOString().slice(0, 10);
  const sub = (c) => subjects.find((s) => s.code === c);
  const list = [...assignments].sort((a, b) => a.due.localeCompare(b.due));

  const post = () => {
    if (!title.trim() || !due) return;
    addAssignment({ subject: user.subject, title, desc, due, by: user.name });
    setTitle(""); setDesc(""); setDue("");
  };

  return (
    <>
      <h2>Assignments</h2>
      {user.role === "faculty" && (
        <div className="card">
          <h3>New assignment for {user.subject}</h3>
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea rows="2" placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <input type="date" value={due} onChange={(e) => setDue(e.target.value)} />
          <button className="primary" onClick={post}>Post Assignment</button>
        </div>
      )}
      {list.map((a) => (
        <div key={a.id} className="card due-item big">
          <div>
            <h3>{a.title}</h3>
            <p>{a.desc}</p>
            <small>
              <span className="chip" style={{ background: sub(a.subject)?.gradient }}>{sub(a.subject)?.name}</span> {a.by}
            </small>
          </div>
          <span className="pill">{a.due < todayStr ? "Overdue: " : "Due: "}{a.due}</span>
        </div>
      ))}
    </>
  );
}