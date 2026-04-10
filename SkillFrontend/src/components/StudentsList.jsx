import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/students";

function StudentList({ setEditData }) {
  const [students, setStudents] = useState([]);

  const fetchData = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteStudent = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchData();
  };

  return (
    <section className="panel panel-table">
      <h3>Student List</h3>

      <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td className="table-actions">
                <button className="btn btn-secondary" onClick={() => setEditData(s)}>Edit</button>
                <button className="btn btn-danger" onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  );
}

export default StudentList;