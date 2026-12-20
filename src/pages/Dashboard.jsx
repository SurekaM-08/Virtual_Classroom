import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { subjects, periods, days } from "../data/seed";
import { initials } from "../components/Layout";

export default function Dashboard() {
  const { user, timetable, attendance, notes, assignments, announcements } = useApp();
  const isStudent = user.role === "student";
  const sub = (c) => subjects.find((s) => s.code === c);
  const mine = (s) => isStudent || s.subject === user.subject;

  const dayIdx = new Date().getDay();
  const weekday = dayIdx >= 1 && dayIdx <= 5;
  const today = weekday ? days[dayIdx - 1] : "Mon";
  const slots = timetable[today]
    .map((code, i) => ({ code, time: periods[i] }))
    .filter((s) => isStudent || s.code === user.subject);

  let present = 0, total = 0;
  if (isStudent) Object.values(attendance[user.id]).forEach((r) => { present += r.present; total += r.total; });
  const pct = total ? Math.round((present / total) * 100) : 0;

  const myClasses = isStudent ? subjects : subjects.filter((s) => s.code === user.subject);
  const myAssign = assignments.filter(mine).sort((a, b) => a.due.localeCompare(b.due));
  const myNotes = notes.filter(mine);

  const stats = [
    { to: "/attendance", cls: "s1", icon: "📅", label: "Attendance", value: isStudent ? pct + "%" : "—" },
    { to: "/classes", cls: "s2", icon: "📖", label: "My Classes", value: myClasses.length },
    { to: "/assignments", cls: "s3", icon: "📋", label: "Assignments", value: myAssign.length },
    { to: "/notes", cls: "s4", icon: "📝", label: "Notes", value: myNotes.length },
  ];

  return (
    <>
      <div className="hero">
        <div className="hero-avatar">{initials(user.name)}</div>
        <div>
          <h2>Hello, <span style={{ color: "#000" }}>{user.name.split(" ")[0]}!</span> 👋</h2>
          <p>Welcome to your Virtual Classroom</p>
          <small>
            {isStudent ? `Student ID: ${user.id}  |  ${user.course}` : `Faculty ID: ${user.id}  |  Subject: ${user.subject}`}
          </small>
        </div>
        <div className="hero-tag">Learn<br />Grow<br />Achieve</div>
      </div>

      <div className="stats">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className={`stat ${s.cls}`}>
            <div className="ico">{s.icon}</div>
            <div><small>{s.label}</small><b>{s.value}</b></div>
          </Link>
        ))}
      </div>

      <div className="grid3">
        <div className="card">
          <div className="card-head">
            <h3>🗓️ {weekday ? "Today's" : "Monday's"} Timetable</h3>
            <Link to="/timetable">View Full →</Link>
          </div>
          {slots.length === 0 && <p>No classes.</p>}
          {slots.map((s, i) => (
            <div key={i} className="slot">
              <span className="t">{s.time}</span>
              <b>{sub(s.code)?.name}</b>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-head">
            <h3>👥 My Classrooms</h3>
            <Link to="/classes">View All →</Link>
          </div>
          <div className="mini-classes">
            {myClasses.slice(0, 3).map((s) => (
              <Link key={s.code} to={`/classroom/${s.code}`} className="mini" style={{ background: s.gradient }}>
                <div className="ico">{s.icon}</div>
                <h4>{s.name}</h4>
                <small>{s.faculty}</small>
              </Link>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>📢 Announcements</h3>
            <Link to="/announcements">View All →</Link>
          </div>
          {announcements.slice(0, 3).map((a) => (
            <div key={a.id} className="announce">
              <span className="dot" />
              <div><b>{a.title}</b><br /><small>{a.date}</small></div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid3">
        {isStudent ? (
          <div className="card">
            <div className="card-head">
              <h3>📊 Attendance Overview</h3>
              <Link to="/attendance">Details →</Link>
            </div>
            <div className="donut-wrap">
              <div className="donut" style={{ background: `conic-gradient(#34a853 0 ${pct}%, #e8eaed ${pct}% 100%)` }}>
                <div>{pct}%</div>
              </div>
              <div>
                <p>🟢 Present: <b>{present}</b></p>
                <p>🔴 Absent: <b>{total - present}</b></p>
                <small>{pct >= 75 ? "Great! Keep it up!" : "Below 75% – attend more classes"}</small>
              </div>
            </div>
          </div>
        ) : (
          <div className="card">
            <div className="card-head"><h3>✅ Attendance</h3><Link to="/attendance">Open →</Link></div>
            <p>Mark attendance for your students in {user.subject}.</p>
          </div>
        )}

        <div className="card">
          <div className="card-head">
            <h3>📋 Upcoming Assignments</h3>
            <Link to="/assignments">View All →</Link>
          </div>
          {myAssign.length === 0 && <p>No assignments.</p>}
          {myAssign.slice(0, 3).map((a) => (
            <div key={a.id} className="due-item">
              <div><b>{a.title}</b><br /><small>{sub(a.subject)?.name}</small></div>
              <span className="pill">Due: {a.due}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-head"><h3>⚡ Quick Access</h3></div>
          <div className="quick">
            <Link to="/notes">📝<br />Notes</Link>
            <Link to="/timetable">🗓️<br />Timetable</Link>
            <Link to="/profile">👤<br />Profile</Link>
            <Link to="/announcements">📢<br />Announcements</Link>
          </div>
        </div>
      </div>
    </>
  );
}