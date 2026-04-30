import { useState } from "react";
import Header from "./Components/Header";
import StudentForm from "./Components/StudentForm";
import Stats from "./Components/Stats";
import StudentTable from "./Components/StudentTable";


const PASS_THRESHOLD = 40;

export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 78 },
    { id: 2, name: "Riya", score: 45 },
    { id: 3, name: "Karan", score: 90 },
    { id: 4, name: "Neha", score: 32 },
  ]);

  const [nameInput, setNameInput] = useState("");
  const [scoreInput, setScoreInput] = useState("");
  const [editScores, setEditScores] = useState({});

  const handleAdd = () => {
    const name = nameInput.trim();
    const score = parseInt(scoreInput, 10);
    if (!name || isNaN(score) || score < 0 || score > 100) return;

    setStudents(prev => [...prev, { id: Date.now(), name, score }]);
    setNameInput("");
    setScoreInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  const handleEditChange = (id, val) => {
    setEditScores(prev => ({ ...prev, [id]: val }));
  };

  const handleDelete = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const handleSave = (id) => {
    const val = parseInt(editScores[id], 10);
    if (isNaN(val) || val < 0 || val > 100) return;

    setStudents(prev =>
      prev.map(s => (s.id === id ? { ...s, score: val } : s))
    );

    setEditScores(prev => {
      const n = { ...prev };
      delete n[id];
      return n;
    });
  };

  const total = students.length;
  const passed = students.filter(s => s.score >= PASS_THRESHOLD).length;
  const avgScore = total
    ? Math.round(students.reduce((a, s) => a + s.score, 0) / total)
    : 0;

  return (
    <div className="sb-wrap">

      <Header />

      <StudentForm
        nameInput={nameInput}
        scoreInput={scoreInput}
        setNameInput={setNameInput}
        setScoreInput={setScoreInput}
        handleAdd={handleAdd}
        handleKeyDown={handleKeyDown}
      />

      <Stats total={total} passed={passed} avgScore={avgScore} />

      <StudentTable
        students={students}
        editScores={editScores}
        handleEditChange={handleEditChange}
        handleSave={handleSave}
        handleDelete={handleDelete}
        PASS_THRESHOLD={PASS_THRESHOLD}
      />

    </div>
  );
}