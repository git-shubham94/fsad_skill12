import { useState } from "react";
import "./App.css";
import AddStudent from "./components/AddStudents";
import StudentList from "./components/StudentsList";

function App() {
  const [editData, setEditData] = useState(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const refresh = () => setRefreshFlag(!refreshFlag);

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Skill Program Dashboard</p>
        <h1>Student Management System</h1>
        <p className="subtitle">Add, update, and track students in a clean and organized workspace.</p>
      </header>

      <section className="layout-grid">
        <AddStudent 
          refresh={refresh}
          editData={editData}
          setEditData={setEditData}
        />

        <StudentList 
          key={refreshFlag}
          setEditData={setEditData}
        />
      </section>
    </main>
  );
}

export default App;