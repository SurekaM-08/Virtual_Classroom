import { useApp } from "../context/AppContext";
import { subjects, users } from "../data/seed";

const empty = { present: 0, total: 0 };
const pctOf = (r) => (r.total ? Math.round((r.present / r.total) * 100) : 0);
const tone = (p) => (p >= 85 ? "good" : p >= 75 ? "warn" : "bad");

export default function Attendance() {
  const { user, attendance, mark } = useApp();

  /* ---------------- STUDENT VIEW ---------------- */
  if (user.role === "student") {
    const mine = attendance[user.id] || {};
    let present = 0, total = 0;
    subjects.forEach((s) => {
      const r = mine[s.code] || empty;
      present += r.present;
      total += r.total;
    });
    const overall = total ? Math.round((present / total) * 100) : 0;

    return (
      <>
        <h2>My Attendance</h2>

        <div className="card att-summary">
          <div className="donut big" style={{ background: `conic-gradient(#34a853 0 ${overall}%, #e8eaed ${overall}% 100%)` }}>
            <div>{overall}%</div>
          </div>
          <div>
            <h3>Overall Attendance</h3>
            <div className="att-pills">
              <span className="pill-green">🟢 Present: {present}</span>
              <span className="pill-red">🔴 Absent: {total - present}</span>
              <span className="pill-blue">📅 Total classes: {total}</span>
            </div>
            <p className={overall >= 75 ? "ok" : "low"}>
              {overall >= 75 ? "Great! You are above the 75% requirement. Keep it up!" : "Warning: below 75%. Attend more classes."}
            </p>
          </div>
        </div>

        <div className="att-grid">
          {subjects.map((s) => {
            const r = mine[s.code] || empty;
            const p = pctOf(r);
            const need = Math.max(0, 3 * r.total - 4 * r.present);
            const canSkip = Math.max(0, Math.floor((4 * r.present) / 3 - r.total));
            return (
              <div key={s.code} className="att-card">
                <div className="att-card-head" style={{ background: s.gradient }}>
                  <span className="att-ico">{s.icon}</span>
                  <div>
                    <b>{s.name}</b>
                    <small>{s.faculty}</small>
                  </div>
                  <span className="att-pct">{p}%</span>
                </div>
                <div className="att-card-body">
                  <div className="bar big">
                    <div className={tone(p)} style={{ width: p + "%" }} />
                  </div>
                  <div className="att-counts">
                    <span>Present <b>{r.present}</b></span>
                    <span>Absent <b>{r.total - r.present}</b></span>
                    <span>Total <b>{r.total}</b></span>
                  </div>
                  <small className={p >= 75 ? "ok" : "low"}>
                    {p >= 75
                      ? `✅ Safe. You can miss ${canSkip} more class${canSkip === 1 ? "" : "es"}.`
                      : `⚠️ Attend the next ${need} classes to reach 75%.`}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  /* ---------------- FACULTY VIEW ---------------- */
  const students = users.filter((u) => u.role === "student");
  const subj = subjects.find((s) => s.code === user.subject);

  return (
    <>
      <h2>Mark Attendance</h2>
      <div className="banner" style={{ background: subj?.gradient }}>
        <h2>{subj?.icon} {subj?.name}</h2>
        <p>Mark today's attendance for each student.</p>
      </div>

      <div className="card scroll">
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Present / Total</th><th>%</th><th>Mark today</th></tr>
          </thead>
          <tbody>
            {students.map((s) => {
              const r = (attendance[s.id] || {})[user.subject] || empty;
              const p = pctOf(r);
              return (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td><b>{s.name}</b></td>
                  <td>{r.present} / {r.total}</td>
                  <td><span className={`tag ${tone(p)}`}>{p}%</span></td>
                  <td>
                    <button className="btn-present" onClick={() => mark(s.id, user.subject, true)}>✔ Present</button>{" "}
                    <button className="btn-absent" onClick={() => mark(s.id, user.subject, false)}>✖ Absent</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}