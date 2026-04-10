import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:8080/students";

function AddStudent({ refresh, editData, setEditData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editData) {
      await axios.put(`${API}/${editData.id}`, form);
      setEditData(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", email: "", course: "" });
    refresh();
  };

  return (
    <section className="panel panel-form">
      <h3>{editData ? "Update Student" : "Add Student"}</h3>

      <div className="field-stack">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        <input name="course" value={form.course} onChange={handleChange} placeholder="Course" />
      </div>

      <div className="actions-row">
        <button className="btn btn-primary" onClick={handleSubmit}>
          {editData ? "Update" : "Add"}
        </button>
        {editData && (
          <button className="btn btn-ghost" onClick={() => setEditData(null)}>
            Cancel
          </button>
        )}
      </div>
    </section>
  );
}

export default AddStudent;