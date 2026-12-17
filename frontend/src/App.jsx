
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');
  const [editingId, setEditingId] = useState(null);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const API = 'http://localhost:5000/api/jobs';

  const fetchJobs = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();
      setJobs(data);
    } catch (error) {
      console.error('Error loading jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const addJob = async (e) => {
    e.preventDefault();

    if (!company.trim() || !role.trim()) {
      alert('Please enter company and role');
      return;
    }

    try {
      const url = editingId ? `${API}/${editingId}` : API;
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company, role, status })
      });

      if (!response.ok) throw new Error('Could not save job');

      setCompany('');
      setRole('');
      setStatus('Applied');
      setEditingId(null);
      fetchJobs();
    } catch (error) {
      alert(error.message);
    }
  };

  const editJob = (job) => {
    setCompany(job.company);
    setRole(job.role);
    setStatus(job.status);
    setEditingId(job._id);
  };

  const deleteJob = async (id) => {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Could not delete job');
      fetchJobs();
    } catch (error) {
      alert(error.message);
    }
  };

  // Dashboard statistics
  const total = jobs.length;
  const selected = jobs.filter(j => j.status === 'Selected').length;
  const rejected = jobs.filter(j => j.status === 'Rejected').length;
  const inProgress = jobs.filter(
    j => j.status === 'Applied' || j.status === 'Interview'
  ).length;

  // Search and filter jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === 'All' || job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <h1>CareerTrack</h1>
      <p>Track your job applications easily</p>

      <div className="stats">
        <div>Total Applications: {total}</div>
        <div>Selected: {selected}</div>
        <div>Rejected: {rejected}</div>
        <div>In Progress: {inProgress}</div>
      </div>

      <form onSubmit={addJob}>
        <input
          placeholder="Company Name"
          value={company}
          onChange={e => setCompany(e.target.value)}
        />

        <input
          placeholder="Job Role"
          value={role}
          onChange={e => setRole(e.target.value)}
        />

        <select
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>

        <button type="submit">
          {editingId ? 'Update Application' : 'Add Application'}
        </button>
      </form>

      <h2>My Applications</h2>

      {/* Search and Filter */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search by company or role..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Applied Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <tr key={job._id}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td>{job.status}</td>
                <td>
                  {job.appliedDate
                    ? new Date(job.appliedDate).toLocaleDateString()
                    : 'Not available'}
                </td>
                <td>
                  <button type="button" onClick={() => editJob(job)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => deleteJob(job._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No applications found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
