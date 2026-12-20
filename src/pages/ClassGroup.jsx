import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { classMembers, classInfo } from "../data/seed";

const fmt = (iso) =>
  new Date(iso).toLocaleString([], { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const initialsOf = (name) =>
  name.replace("Prof. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function ClassGroup() {
  const { user, chat, sendChat } = useApp();
  const [text, setText] = useState("");
  const endRef = useRef(null);
  const find = (id) => classMembers.find((m) => m.id === id);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.length]);

  const send = () => {
    if (!text.trim()) return;
    sendChat(text.trim());
    setText("");
  };

  return (
    <>
      <h2>Class Group</h2>
      <div className="group">
        <div className="card chat-box">
          <div className="chat-head">
            <b>💬 {classInfo.name}</b>
            <small>{classMembers.length} / {classInfo.maxMembers} members · phone numbers are hidden</small>
          </div>

          <div className="chat-msgs">
            {chat.map((m) => {
              const p = find(m.senderId);
              const role = p ? p.role : "Student";
              const mine = m.senderId === user.id;
              return (
                <div key={m.id} className={`msg ${mine ? "me" : ""}`}>
                  <div className="who">
                    {mine ? "You" : p ? p.name : "Member"}{" "}
                    <span className={`role role-${role}`}>{role}</span>
                  </div>
                  <div>{m.text}</div>
                  <small>{fmt(m.time)}</small>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>

          <div className="chat-input">
            <input
              placeholder="Type a message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <button className="primary" onClick={send}>Send ➤</button>
          </div>
        </div>

        <div className="card members">
          <h3>👥 Members ({classMembers.length}/{classInfo.maxMembers})</h3>
          <div className="member-list">
            {classMembers.map((m) => (
              <div key={m.id} className="member">
                <div className="fac-avatar small">{initialsOf(m.name)}</div>
                <span>{m.name}{m.id === user.id ? " (You)" : ""}</span>
                <span className={`role role-${m.role}`}>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}