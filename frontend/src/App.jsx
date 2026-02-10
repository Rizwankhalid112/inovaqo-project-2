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
    if (window.confirm("Delete this record permanently?")) {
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
    } catch { alert("Could not add subject"); }
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] text-slate-900 font-sans p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header section with Stats */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">
              Portal<span className="text-indigo-600">.</span>
            </h1>
            <p className="text-slate-500 font-semibold mt-1 uppercase text-xs tracking-widest">Student Management v2.0</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Registered</p>
              <p className="text-xl font-black text-indigo-600">{students.length}</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Form Side - Sticky for better UX */}
          <aside className="lg:col-span-4">
            <div className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-indigo-100 border border-slate-100 sticky top-10">
              <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full animate-pulse ${editingId ? 'bg-amber-500' : 'bg-indigo-500'}`} />
                {editingId ? "Edit Student" : "Register"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Name</label>
                  <input
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-4 focus:border-indigo-500 focus:bg-white transition-all outline-none font-medium"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-4 focus:border-indigo-500 focus:bg-white transition-all outline-none font-medium"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                {!editingId && (
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Primary Subject</label>
                    <input
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-4 focus:border-indigo-500 focus:bg-white transition-all outline-none font-medium"
                      value={formData.initial_subject}
                      onChange={e => setFormData({ ...formData, initial_subject: e.target.value })}
                      required
                    />
                  </div>
                )}
                <div className="pt-4">
                  <button type="submit" className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-slate-200 transition-all transform active:scale-95">
                    {editingId ? "Update Record" : "Confirm Enrollment"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="w-full mt-3 py-3 text-slate-400 font-bold hover:text-slate-600 transition-all"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({ name: '', email: '', initial_subject: '' });
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </aside>

          {/* List Side */}
          <main className="lg:col-span-8">
            <div className="space-y-4">
              {students.map(st => (
                <div key={st.id} className="group bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all flex flex-col md:flex-row items-center gap-8">
                  
                  <div className="flex-1 w-full">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-[10px] font-black bg-indigo-50 text-indigo-500 px-3 py-1 rounded-lg uppercase tracking-tighter">UID: {st.id}</span>
                      <h4 className="text-xl font-bold text-slate-800">{st.name}</h4>
                    </div>
                    <p className="text-slate-400 text-sm font-medium mb-5">{st.email}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {st.subjects.map(sub => (
                        <span key={sub.id} className="px-4 py-1.5 bg-slate-900 text-white text-[10px] font-bold rounded-xl uppercase tracking-widest">
                          {sub.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Actions Area */}
                  <div className="w-full md:w-auto flex flex-col gap-4 md:pl-8 md:border-l border-slate-100">
                    <div className="flex gap-2">
                      <input
                        className="w-full md:w-32 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs outline-none focus:border-indigo-500"
                        placeholder="Enroll course..."
                        onChange={e => setNewSubject(e.target.value)}
                      />
                      <button
                        onClick={() => handleAddSubject(st.id)}
                        className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-slate-900 transition-all"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex justify-between md:justify-end gap-6 pt-2">
                      <button
                        onClick={() => {
                          setEditingId(st.id);
                          setFormData({ name: st.name, email: st.email, initial_subject: '' });
                        }}
                        className="text-xs font-bold text-slate-300 hover:text-indigo-600 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(st.id)}
                        className="text-xs font-bold text-slate-300 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;