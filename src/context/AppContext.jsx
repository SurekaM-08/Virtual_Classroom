import { createContext, useContext, useEffect, useState } from "react";
import {
  users, initialTimetable, initialAttendance, initialNotes,
  initialAssignments, initialAnnouncements, initialMarks, initialChat,
} from "../data/seed";

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

function usePersist(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue];
}

const today = () => new Date().toISOString().slice(0, 10);

export function AppProvider({ children }) {
  const [savedUser, setSavedUser] = usePersist("vc_user", null);
  const [timetable, setTimetable] = usePersist("vc_timetable", initialTimetable);
  const [attendance, setAttendance] = usePersist("vc_attendance", initialAttendance);
  const [notes, setNotes] = usePersist("vc_notes_v2", initialNotes);
  const [assignments, setAssignments] = usePersist("vc_assignments", initialAssignments);
  const [announcements, setAnnouncements] = usePersist("vc_announcements", initialAnnouncements);
  const [marks, setMarks] = usePersist("vc_marks", initialMarks);
  const [chat, setChat] = usePersist("vc_chat", initialChat);

  // always read the latest details (name, course...) from seed.js
  const user = savedUser ? users.find((u) => u.id === savedUser.id) || null : null;

  const login = (id, password) => {
    const found = users.find((u) => u.id === id && u.password === password);
    if (found) setSavedUser({ id: found.id });
    return !!found;
  };
  const logout = () => setSavedUser(null);

  const setSlot = (day, index, code) =>
    setTimetable({ ...timetable, [day]: timetable[day].map((c, i) => (i === index ? code : c)) });

  const addNote = (note) => setNotes([{ ...note, id: Date.now(), date: today() }, ...notes]);
  const addAssignment = (a) => setAssignments([{ ...a, id: Date.now() }, ...assignments]);
  const addAnnouncement = (a) => setAnnouncements([{ ...a, id: Date.now(), date: today() }, ...announcements]);

  const mark = (studentId, subject, present) => {
    const rec = attendance[studentId][subject];
    setAttendance({
      ...attendance,
      [studentId]: {
        ...attendance[studentId],
        [subject]: { present: rec.present + (present ? 1 : 0), total: rec.total + 1 },
      },
    });
  };

  const setMark = (studentId, sem, index, field, value) =>
    setMarks({
      ...marks,
      [studentId]: {
        ...marks[studentId],
        [sem]: marks[studentId][sem].map((s, i) => (i === index ? { ...s, [field]: value } : s)),
      },
    });

  const sendChat = (text) =>
    setChat([...chat, { id: Date.now(), senderId: user.id, text, time: new Date().toISOString() }]);

  return (
    <Ctx.Provider
      value={{
        user, login, logout, timetable, setSlot, attendance, mark,
        notes, addNote, assignments, addAssignment, announcements, addAnnouncement,
        marks, setMark, chat, sendChat,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}