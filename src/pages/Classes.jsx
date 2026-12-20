import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { subjects } from "../data/seed";

export default function Classes() {
  const { user } = useApp();
  const list = user.role === "student" ? subjects : subjects.filter((s) => s.code === user.subject);
  return (
    <>
      <h2>My Classroom</h2>
      <div className="grid">
        {list.map((s) => (
          <Link key={s.code} to={`/classroom/${s.code}`} className="class-card">
            <div className="class-head" style={{ background: s.gradient }}>
              <div className="big-ico">{s.icon}</div>
              <h3>{s.name}</h3>
              <p>{s.faculty}</p>
            </div>
            <div className="class-foot">Open notes & posts →</div>
          </Link>
        ))}
      </div>
    </>
  );
}