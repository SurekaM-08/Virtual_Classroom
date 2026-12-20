import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const links = [
  ["/", "🏠", "Dashboard"],
  ["/classes", "📚", "My Classroom"],
  ["/timetable", "🗓️", "Timetable"],
  ["/attendance", "✅", "Attendance"],
  ["/marks", "🎓", "Marks"],
  ["/notes", "📝", "Notes"],
  ["/assignments", "📋", "Assignments"],
  ["/announcements", "📢", "Announcements"],
  ["/profile", "👤", "My Profile"],
  ["/faculty", "👨‍🏫", "Faculty"],
  ["/group", "💬", "Class Group"],
];

export const initials = (name) =>
  name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function Layout({ children }) {
  const { user, logout, announcements } = useApp();
  const navigate = useNavigate();
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">🎓</div>
          <h1>Virtual<br />Classroom</h1>
        </div>
        <nav className="nav">
          {links.map(([to, icon, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
              <span>{icon}</span> {label}
            </NavLink>
          ))}
        </nav>
        <button className="logout" onClick={logout}>🚪 Logout</button>
      </aside>
      <div className="main">
        <header className="topbar">
          <span className="title">{user.role === "faculty" ? "Faculty Portal" : "Student Portal"}</span>
          <div className="top-right">
            <button className="bell" onClick={() => navigate("/announcements")}>
              🔔<i>{announcements.length}</i>
            </button>
            <div className="avatar">{initials(user.name)}</div>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}