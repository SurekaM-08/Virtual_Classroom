export const subjects = [
  { code: "JAVA", name: "Java Programming", icon: "☕", color: "#4285f4", gradient: "linear-gradient(135deg,#4285f4,#7b5cf0)", faculty: "Prof. Anitha" },
  { code: "PYTHON", name: "Python", icon: "🐍", color: "#34a853", gradient: "linear-gradient(135deg,#34a853,#0fb8a5)", faculty: "Prof. Ramesh" },
  { code: "DBMS", name: "Database Systems", icon: "🗄️", color: "#f9ab00", gradient: "linear-gradient(135deg,#fbbc05,#f57c00)", faculty: "Prof. Meena" },
  { code: "WEB", name: "Web Technology", icon: "🌐", color: "#a142f4", gradient: "linear-gradient(135deg,#a142f4,#e0509a)", faculty: "Prof. Suresh" },
  { code: "MATH", name: "Mathematics", icon: "📐", color: "#ea4335", gradient: "linear-gradient(135deg,#ea4335,#ff7a59)", faculty: "Prof. Lakshmi" },
];

export const initialAssignments = [
  { id: 1, subject: "PYTHON", title: "Student Mark Calculator", desc: "Write a Python program to calculate total and grade.", due: "2026-12-22", by: "Prof. Ramesh" },
  { id: 2, subject: "JAVA", title: "OOP Mini Project", desc: "Library management using classes and inheritance.", due: "2026-12-24", by: "Prof. Anitha" },
  { id: 3, subject: "DBMS", title: "ER Diagram", desc: "Draw an ER diagram for a college database.", due: "2026-12-28", by: "Prof. Meena" },
];

export const initialAnnouncements = [
  { id: 1, title: "New Assignment for Python", body: "Due on Dec 22, 2026.", date: "2026-12-19", by: "Prof. Ramesh" },
  { id: 2, title: "Timetable Updated", body: "Check the new schedule.", date: "2026-12-18", by: "Prof. Anitha" },
  { id: 3, title: "College Fest 2026", body: "Registrations are open!", date: "2026-12-15", by: "Admin" },
];

export const periods = ["9:00-9:50", "9:50-10:40", "11:00-11:50", "11:50-12:40", "1:30-2:20"];
export const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export const users = [
  {
    id: "39306", password: "1234", role: "student", name: "SUREKA M",
    course: "B.Sc. AIML", batch: "2024", gender: "Female", bloodGroup: "O+",
    mobile: "9000000001", parentMobile: "9000000002",
    father: "Father Name", fatherOccupation: "Clerk", mother: "Mother Name",
    aadhaar: "XXXX XXXX 1932", appNo: "240955",
  },
  {
    id: "39307", password: "1234", role: "student", name: "Arun S",
    course: "B.Sc. AIML", batch: "2024", gender: "Female", bloodGroup: "O+",
    mobile: "9000000003", parentMobile: "9000000004",
    father: "Father Name", fatherOccupation: "Teacher", mother: "Mother Name",
    aadhaar: "XXXX XXXX 0000", appNo: "240956",
  },
  { id: "F001", password: "1234", role: "faculty", name: "Prof. Anitha", subject: "JAVA" },
  { id: "F002", password: "1234", role: "faculty", name: "Prof. Ramesh", subject: "PYTHON" },
];

export const initialTimetable = {
  Mon: ["JAVA", "PYTHON", "DBMS", "WEB", "MATH"],
  Tue: ["PYTHON", "JAVA", "MATH", "DBMS", "WEB"],
  Wed: ["DBMS", "WEB", "JAVA", "PYTHON", "MATH"],
  Thu: ["WEB", "MATH", "PYTHON", "JAVA", "DBMS"],
  Fri: ["MATH", "DBMS", "WEB", "PYTHON", "JAVA"],
};

const att = (p, t) => ({ present: p, total: t });
export const initialAttendance = {
  "39306": { JAVA: att(18, 20), PYTHON: att(15, 20), DBMS: att(17, 20), WEB: att(19, 20), MATH: att(13, 20) },
  "39307": { JAVA: att(16, 20), PYTHON: att(18, 20), DBMS: att(14, 20), WEB: att(17, 20), MATH: att(19, 20) },
};

export const initialNotes = [
  { id: 1, subject: "JAVA", title: "Unit 1: OOP Basics", body: "Classes, objects, constructors and the four pillars of OOP. Read chapters 1 and 2.", by: "Prof. Anitha", date: "2026-12-10" },
  { id: 2, subject: "JAVA", title: "Unit 2: Exception Handling", body: "try, catch, finally, throw and throws. Checked vs unchecked exceptions.", by: "Prof. Anitha", date: "2026-12-14" },
  { id: 3, subject: "PYTHON", title: "Unit 1: Python Basics", body: "Variables, data types, operators, input/output and control statements.", by: "Prof. Ramesh", date: "2026-12-11" },
  { id: 4, subject: "PYTHON", title: "Unit 2: Lists, Tuples and Dictionaries", body: "List slicing, tuple immutability, dictionary methods and list comprehensions.", by: "Prof. Ramesh", date: "2026-12-15" },
  { id: 5, subject: "DBMS", title: "Unit 1: Introduction to DBMS", body: "Database vs file system, data models, three-schema architecture and ER model.", by: "Prof. Meena", date: "2026-12-09" },
  { id: 6, subject: "DBMS", title: "Unit 2: SQL Queries", body: "DDL, DML and DCL commands, SELECT with WHERE, GROUP BY, HAVING and joins.", by: "Prof. Meena", date: "2026-12-13" },
  { id: 7, subject: "WEB", title: "Unit 1: HTML and CSS", body: "Page structure, semantic tags, forms, the box model, flexbox and grid.", by: "Prof. Suresh", date: "2026-12-08" },
  { id: 8, subject: "WEB", title: "Unit 2: JavaScript Basics", body: "let and const, functions, arrays, DOM manipulation and events.", by: "Prof. Suresh", date: "2026-12-12" },
  { id: 9, subject: "MATH", title: "Unit 1: Matrices", body: "Types of matrices, determinant, inverse, rank and solving linear equations.", by: "Prof. Lakshmi", date: "2026-12-07" },
  { id: 10, subject: "MATH", title: "Unit 2: Probability", body: "Probability rules, conditional probability, Bayes theorem and examples.", by: "Prof. Lakshmi", date: "2026-12-16" },
];

const sub = (code, name, credits, internal, external) => ({ code, name, credits, internal, external });

const kelvinMarks = {
  1: [
    sub("BIT101", "Programming in C", 4, 22, 61),
    sub("BIT102", "Computer Fundamentals", 3, 20, 58),
    sub("BIT103", "Mathematics I", 4, 18, 55),
    sub("BIT104", "English I", 3, 21, 60),
    sub("BIT105", "Digital Logic", 4, 23, 64),
  ],
  2: [
    sub("BIT201", "Data Structures", 4, 23, 66),
    sub("BIT202", "Java Programming", 4, 24, 68),
    sub("BIT203", "Mathematics II", 4, 19, 52),
    sub("BIT204", "English II", 3, 22, 62),
    sub("BIT205", "Operating Systems", 4, 21, 59),
  ],
  3: [
    sub("BIT301", "Python Programming", 4, 24, 70),
    sub("BIT302", "Database Management Systems", 4, 23, 65),
    sub("BIT303", "Computer Networks", 4, 20, 57),
    sub("BIT304", "Statistics", 3, 18, 54),
    sub("BIT305", "Web Technology", 4, 24, 69),
  ],
  4: [
    sub("BIT401", "Software Engineering", 4, 22, 63),
    sub("BIT402", "Advanced Java", 4, 23, 67),
    sub("BIT403", "Cloud Computing", 3, 21, 60),
    sub("BIT404", "Mobile App Development", 4, 24, 71),
    sub("BIT405", "Data Mining", 3, 20, 56),
  ],
  5: [
    sub("BIT501", "Machine Learning", 4, 23, 66),
    sub("BIT502", "Full Stack Development", 4, 25, 72),
    sub("BIT503", "Cyber Security", 3, 22, 61),
    sub("BIT504", "Project Work", 4, 24, 70),
    sub("BIT505", "Elective: IoT", 3, 21, 58),
  ],
};

const shiftMarks = (marks, d) =>
  Object.fromEntries(
    Object.entries(marks).map(([sem, list]) => [
      sem,
      list.map((s, i) => ({
        ...s,
        internal: Math.max(0, Math.min(25, s.internal + (i % 2 ? -d : d))),
        external: Math.max(0, Math.min(75, s.external + (i % 3 ? d * 2 : -d * 2))),
      })),
    ])
  );

export const initialMarks = {
  "39306": kelvinMarks,
  "39307": shiftMarks(kelvinMarks, 2),
};
export const classInfo = { name: "B.Sc. IT – Batch 2024", tutorId: "F001", maxMembers: 40 };

export const facultyDetails = [
  { id: "F001", name: "Prof. Deepika", subject: "JAVA", designation: "Assistant Professor", department: "Information Technology" },
  { id: "F002", name: "Prof. Jeru", subject: "PYTHON", designation: "Assistant Professor", department: "Hindi" },
  { id: "F003", name: "Prof. Rijo", subject: "DBMS", designation: "Associate Professor", department: "Deep Learning" },
  { id: "F004", name: "Prof. Blessy", subject: "WEB", designation: "Assistant Professor", department: "Professional Ethics" },
  { id: "F005", name: "Prof. Marcia", subject: "MATH", designation: "Associate Professor", department: "Computer Networks" },
];

export const initialChat = [
  { id: 1, senderId: "F001", text: "Welcome to the class group. Please ask your doubts here.", time: "2026-12-18T09:00:00.000Z" },
  { id: 2, senderId: "39306", text: "Thank you, madam.", time: "2026-12-18T09:05:00.000Z" },
];
const uname = (id) => users.find((u) => u.id === id)?.name;

const otherStudents = [
  "Jenifer K", "Divya Shree", "Shree S", "Deepika M", "Shamrith P", "Joe ", "Jeru T", "Shiny Marget B",
  "Ruby Helon J", "Berned Vincet", "Archnana G", "Marcia A", "Biya N", "Abinaya L", "Bharath C", "Deepak S",
  "Elango R", "Fathima N", "Gokul P", "Hariharan J", "Indhu M", "Jeevan K", "Kavya S", "Logesh V",
  "Madhan B", "Nithya R", "Praveen T", "Ramya K", "Santhosh M", "Thamarai S", "Udhaya K", "Varsha D", "Yogesh R",
];

export const classMembers = [
  { id: "F001", name: uname("F001"), role: "Tutor" },
  { id: "F002", name: uname("F002"), role: "Faculty" },
  { id: "F003", name: "Prof. Meena", role: "Faculty" },
  { id: "F004", name: "Prof. Suresh", role: "Faculty" },
  { id: "F005", name: "Prof. Lakshmi", role: "Faculty" },
  { id: "39306", name: uname("39306"), role: "Student" },
  { id: "39307", name: uname("39307"), role: "Student" },
  ...otherStudents.map((name, i) => ({ id: "S" + (i + 1), name, role: "Student" })),
];