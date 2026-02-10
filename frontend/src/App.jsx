import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:8000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', initial_subject: '' });
  const [editingId, setEditingId] = useState(null); 
  const [newSubject, setNewSubject] = useState(""); 

  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (err) { console.error("Error fetching data", err); }
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, { name: formData.name, email: formData.email });
        setEditingId(null);
      } else {
        await axios.post(API_URL + "/", formData);
      }
      setFormData({ name: '', email: '', initial_subject: '' });
      fetchStudents();
    } catch (err) { alert(err.response?.data?.detail || "Action failed"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this student?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    }
  };

  const handleAddSubject = async (studentId) => {
    if (!newSubject) return;
    try {
      await axios.post(`${API_URL}/${studentId}/enroll`, { name: newSubject });
      setNewSubject("");
      fetchStudents();
    } catch (err) { alert("Could not add subject"); }
  };

  const startEdit = (student) => {
    setEditingId(student.id);
    setFormData({ name: student.name, email: student.email, initial_subject: 'N/A' });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Student Management System</h1>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', border: '1px solid #ccc', padding: '15px' }}>
        <h3>{editingId ? "Update Student" : "Register New Student"}</h3>
        <input placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <input placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
        {!editingId && (
          <input placeholder="Initial Subject" value={formData.initial_subject} onChange={e => setFormData({...formData, initial_subject: e.target.value})} required />
        )}
        <button type="submit" style={{ marginLeft: '10px' }}>{editingId ? "Save Changes" : "Register"}</button>
        {editingId && <button onClick={() => {setEditingId(null); setFormData({name:'', email:'', initial_subject:''})}}>Cancel</button>}
      </form>

      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#0e0909' }}>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Subjects</th>
            <th>Manage Subjects</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.subjects.map(sub => <span key={sub.id} style={{ marginRight: '5px', backgroundColor: '#181212', padding: '2px 5px', borderRadius: '4px' }}>{sub.name}</span>)}</td>
              <td>
                <input placeholder="New subject" onChange={(e) => setNewSubject(e.target.value)} />
                <button onClick={() => handleAddSubject(s.id)}>Add</button>
              </td>
              <td>
                <button onClick={() => startEdit(s)} style={{ marginRight: '5px' }}>Edit</button>
                <button onClick={() => handleDelete(s.id)} style={{ color: 'red' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;