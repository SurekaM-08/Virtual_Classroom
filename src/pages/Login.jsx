import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { login } = useApp();
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  const submit = () => {
    if (!login(id.trim(), pw)) setErr("Invalid ID or password");
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <h2>🎓 Virtual Classroom</h2>
        <p>Sign in with your Student / Faculty ID</p>
        <input placeholder="Student or Faculty ID" value={id} onChange={(e) => setId(e.target.value)} />
        <input type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()} />
        {err && <div className="error">{err}</div>}
        <button className="primary" onClick={submit}>Login</button>
        <small>Demo: 39306 / 1234 (student) · F001 / 1234 (faculty)</small>
      </div>
    </div>
  );
}