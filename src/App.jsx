import { Routes, Route, Navigate } from "react-router-dom";
import { useApp } from "./context/AppContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Classes from "./pages/Classes";
import Profile from "./pages/Profile";
import Timetable from "./pages/Timetable";
import Attendance from "./pages/Attendance";
import Classroom from "./pages/Classroom";
import Notes from "./pages/Notes";
import Assignments from "./pages/Assignments";
import Announcements from "./pages/Announcements";
import Marks from "./pages/Marks";
import Faculty from "./pages/Faculty";
import ClassGroup from "./pages/ClassGroup";

export default function App() {
  const { user } = useApp();
  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classroom/:code" element={<Classroom />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/marks" element={<Marks />} />
        <Route path="/faculty" element={<Faculty />} />
<Route path="/group" element={<ClassGroup />} /></Routes>
    </Layout>
  );
}