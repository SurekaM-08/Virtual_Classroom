import { useApp } from "../context/AppContext";
import { subjects, periods, days } from "../data/seed";

export default function Timetable() {
  const { user, timetable, setSlot } = useApp();
  const isFaculty = user.role === "faculty";
  const color = (c) => subjects.find((s) => s.code === c)?.gradient

  return (
    <>
      <h2>Timetable {isFaculty && <small>(you can edit)</small>}</h2>
      <div className="card scroll">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              {periods.map((p) => <th key={p}>{p}</th>)}
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d}>
                <td><b>{d}</b></td>
                {timetable[d].map((code, i) => (
                  <td key={i}>
                    {isFaculty ? (
                      <select value={code} onChange={(e) => setSlot(d, i, e.target.value)}>
                        {subjects.map((s) => <option key={s.code} value={s.code}>{s.code}</option>)}
                      </select>
                    ) : (
                      <span className="chip" style={{ background: color(code) }}>{code}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}