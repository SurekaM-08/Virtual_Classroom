import { subjects, facultyDetails, classInfo } from "../data/seed";
import { initials } from "../components/Layout";

export default function Faculty() {
  const tutor = facultyDetails.find((f) => f.id === classInfo.tutorId);
  const tutorSubject = subjects.find((s) => s.code === tutor?.subject);

  return (
    <>
      <h2>Subjects & Faculty</h2>

      {tutor && (
        <div className="tutor-banner">
          <div className="fac-avatar big">{initials(tutor.name.replace("Prof. ", ""))}</div>
          <div>
            <small>Class Tutor</small>
            <h3>{tutor.name}</h3>
            <p>{tutor.designation} · {classInfo.name}</p>
          </div>
          <span className="role role-Tutor">Tutor</span>
        </div>
      )}

      <div className="grid">
        {subjects.map((s) => {
          const f = facultyDetails.find((x) => x.name === s.faculty);
          const isTutor = f?.id === classInfo.tutorId;
          return (
            <div key={s.code} className="class-card static">
              <div className="class-head" style={{ background: s.gradient, minHeight: 120 }}>
                <div className="big-ico">{s.icon}</div>
                <h3>{s.name}</h3>
                <p>{s.code}</p>
              </div>
              <div className="fac-body">
                <div className="fac-avatar">{initials((f?.name || s.faculty).replace("Prof. ", ""))}</div>
                <div>
                  <b>{f?.name || s.faculty}</b>
                  <br />
                  <small>{f?.designation}</small>
                  <br />
                  <small>{f?.department}</small>
                </div>
                {isTutor && <span className="role role-Tutor">Tutor</span>}
              </div>
            </div>
          );
        })}
      </div>
      {tutorSubject && <small>The tutor also teaches {tutorSubject.name}.</small>}
    </>
  );
}