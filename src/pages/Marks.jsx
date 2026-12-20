import { useState } from "react";
import { useApp } from "../context/AppContext";
import { users } from "../data/seed";

const SEMS = [1, 2, 3, 4, 5];

const grade = (t) =>
  t >= 90 ? ["O", 10] :
  t >= 80 ? ["A+", 9] :
  t >= 70 ? ["A", 8] :
  t >= 60 ? ["B+", 7] :
  t >= 50 ? ["B", 6] :
  t >= 40 ? ["C", 5] : ["F", 0];

const totalOf = (s) => s.internal + s.external;

const stats = (list = []) => {
  let pts = 0, cr = 0, fails = 0;
  list.forEach((s) => {
    const p = grade(totalOf(s))[1];
    pts += p * s.credits;
    cr += s.credits;
    if (p === 0) fails++;
  });
  return { sgpa: cr ? pts / cr : 0, credits: cr, fails };
};

const clamp = (v, max) => Math.max(0, Math.min(max, Number(v) || 0));

export default function Marks() {
  const { user, marks, setMark } = useApp();
  const students = users.filter((u) => u.role === "student");
  const isFaculty = user.role === "faculty";
  const [sem, setSem] = useState(5);
  const [sid, setSid] = useState(students[0].id);

  const studentId = isFaculty ? sid : user.id;
  const data = marks[studentId] || {};
  const list = data[sem] || [];
  const cur = stats(list);

  let pts = 0, cr = 0;
  SEMS.forEach((n) => {
    (data[n] || []).forEach((s) => {
      pts += grade(totalOf(s))[1] * s.credits;
      cr += s.credits;
    });
  });
  const cgpa = cr ? pts / cr : 0;
  const semTotal = list.reduce((a, s) => a + totalOf(s), 0);

  return (
    <>
      <h2>{isFaculty ? "Student Marks" : "My Marks"}</h2>

      {isFaculty && (
        <div className="card">
          <label className="lbl">Select student</label>
          <select value={sid} onChange={(e) => setSid(e.target.value)}>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id} · {s.name}
              </option>
            ))}
          </select>
          <small>Change the marks in the table below. They save automatically.</small>
        </div>
      )}

      <div className="marks-stats">
        <div className="stat s1">
          <div className="ico">🎯</div>
          <div><small>Semester {sem} SGPA</small><b>{cur.sgpa.toFixed(2)}</b></div>
        </div>
        <div className="stat s2">
          <div className="ico">🏆</div>
          <div><small>Overall CGPA</small><b>{cgpa.toFixed(2)}</b></div>
        </div>
        <div className="stat s3">
          <div className="ico">📚</div>
          <div><small>Credits (Sem {sem})</small><b>{cur.credits}</b></div>
        </div>
        <div className="stat s4">
          <div className="ico">{cur.fails ? "⚠️" : "✅"}</div>
          <div><small>Result</small><b>{cur.fails ? "Arrear" : "Pass"}</b></div>
        </div>
      </div>

      <div className="card">
        <div className="card-head"><h3>📈 Semester-wise SGPA</h3></div>
        <div className="trend">
          {SEMS.map((n) => {
            const g = stats(data[n]).sgpa;
            return (
              <button
                key={n}
                className={`trend-col ${sem === n ? "on" : ""}`}
                onClick={() => setSem(n)}
              >
                <span className="trend-val">{g.toFixed(2)}</span>
                <div className="trend-bar">
                  <div style={{ height: (g / 10) * 100 + "%" }} />
                </div>
                <span>Sem {n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="chips">
        {SEMS.map((n) => (
          <button key={n} className={sem === n ? "on" : ""} onClick={() => setSem(n)}>
            Semester {n}
          </button>
        ))}
      </div>

      <div className="card scroll">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Subject</th>
              <th>Credits</th>
              <th>Internal /25</th>
              <th>External /75</th>
              <th>Total /100</th>
              <th>Grade</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {list.map((s, i) => {
              const t = totalOf(s);
              const g = grade(t)[0];
              const p = grade(t)[1];
              return (
                <tr key={s.code}>
                  <td>{s.code}</td>
                  <td><b>{s.name}</b></td>
                  <td>{s.credits}</td>
                  <td>
                    {isFaculty ? (
                      <input
                        className="mark-in"
                        type="number"
                        min="0"
                        max="25"
                        value={s.internal}
                        onChange={(e) => setMark(studentId, sem, i, "internal", clamp(e.target.value, 25))}
                      />
                    ) : (
                      s.internal
                    )}
                  </td>
                  <td>
                    {isFaculty ? (
                      <input
                        className="mark-in"
                        type="number"
                        min="0"
                        max="75"
                        value={s.external}
                        onChange={(e) => setMark(studentId, sem, i, "external", clamp(e.target.value, 75))}
                      />
                    ) : (
                      s.external
                    )}
                  </td>
                  <td><b>{t}</b></td>
                  <td>
                    <span className={`grade g-${g.replace("+", "p")}`}>{g}</span>
                  </td>
                  <td>
                    <span className={`tag ${p ? "good" : "bad"}`}>{p ? "Pass" : "Fail"}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="5"><b>Semester {sem} total</b></td>
              <td><b>{semTotal} / {list.length * 100}</b></td>
              <td colSpan="2"><b>SGPA {cur.sgpa.toFixed(2)}</b></td>
            </tr>
          </tfoot>
        </table>
      </div>
          </>
  );
}