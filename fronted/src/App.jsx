
import { useState , useEffect } from 'react';
import './App.css';

function App() {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('');
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [dateApplied, setDateApplied] = useState('');
  const [notes, setNotes] = useState(''); 
const [jobs, setJobs] = useState([]);

useEffect(() => {
  fetch('http://localhost:5000/api/jobs')
    .then((response) => response.json())
    .then((data) => {
      setJobs(data);
    })
    .catch((error) => {
      console.log('Error fetching jobs:', error);
    });
}, []);

const totalJobs = jobs.length;

const selectedCount = jobs.filter(
  (job) => job.status === 'Selected'
).length;

const progress = totalJobs === 0
  ? 0
  : Math.round((selectedCount / totalJobs) * 100);


async function addJob() {
  if (company === '' || role === '' || location === '') {
    alert('Please fill all fields');
    return;
  }

  const newJob = {
    company: company,
    role: role,
    location: location,
    status: 'Applied',
    dateApplied: dateApplied,
    notes: notes
  };

  try {
    const response = await fetch('http://localhost:5000/api/jobs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newJob)
    });

    const savedJob = await response.json();

    if (!response.ok) {
      throw new Error(savedJob.message || 'Failed to add job');
    }

    setJobs([...jobs, savedJob]);

    setCompany('');
    setRole('');
    setLocation('');
    setDateApplied('');
    setNotes('');

    alert('Job added successfully!');
  } catch (error) {
    console.log('Error adding job:', error);
    alert('Failed to add job');
  }
}

function editJob(id) {
  const selectedJob = jobs.find((job) => job._id === id);

  setCompany(selectedJob.company);
  setRole(selectedJob.role);
  setLocation(selectedJob.location);
  setEditId(id);
  setDateApplied(selectedJob.dateApplied || '');
  setNotes(selectedJob.notes || '');
}
 
async function deleteJob(id) {
  const confirmDelete = window.confirm('Are you sure you want to delete this job?');

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: 'DELETE'
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete job');
    }

    setJobs(jobs.filter((job) => job._id !== id));

    alert('Job deleted successfully!');
  } catch (error) {
    console.log('Error deleting job:', error);
    alert('Failed to delete job');
  }
}

async function updateJob() {
  const updatedJob = {
    company: company,
    role: role,
    location: location,
    dateApplied: dateApplied,
    notes: notes
  };

  try {
    const response = await fetch(`http://localhost:5000/api/jobs/${editId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updatedJob)
    });

    const savedJob = await response.json();

    if (!response.ok) {
      throw new Error(savedJob.message || 'Failed to update job');
    }

    setJobs(jobs.map((job) =>
      job._id === editId ? savedJob : job
    ));

    setCompany('');
    setRole('');
    setLocation('');
    setEditId(null);
    setDateApplied('');
    setNotes('');

    alert('Job updated successfully!');
  } catch (error) {
    console.log('Error updating job:', error);
    alert('Failed to update job');
  }
}

async function updateStatus(id, newStatus) {
  try {
    const response = await fetch(`http://localhost:5000/api/jobs/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: newStatus })
    });

    const updatedJob = await response.json();

    if (!response.ok) {
      throw new Error(updatedJob.message || 'Failed to update status');
    }

    setJobs(jobs.map((job) =>
      job._id === id ? updatedJob : job
    ));

  } catch (error) {
    console.log('Error updating status:', error);
    alert('Failed to update status');
  }
}

const filteredJobs = jobs.filter((job) => {

  const matchesSearch =
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.role.toLowerCase().includes(search.toLowerCase());

  const matchesStatus =
    filterStatus === 'All' || job.status === filterStatus;

  return matchesSearch && matchesStatus;
});

  return (
    <div className="app">
      <h1>Job Application Tracker</h1>
      <p>Manage and track your job applications</p>

      <input type="text"
       placeholder="Search by company or role..."
       value={search}
       onChange={(e) => setSearch(e.target.value)}
      />

<select
  value={filterStatus}
  onChange={(e) => setFilterStatus(e.target.value)}
>
  <option value="All">All Applications</option>
  <option value="Applied">Applied</option>
  <option value="Interview">Interview</option>
  <option value="Selected">Selected</option>
  <option value="Rejected">Rejected</option>
</select>

      <div className="dashboard">
        <div className="card total-card">
          <h3>Total Applications</h3>
          <h2>{jobs.length}</h2>
        </div>

        <div className="card interview-card">
          <h3>Interviews</h3>
          <h2>{jobs.filter((job) => job.status === 'Interview').length}</h2>
        </div>

        <div className="card selected-card">
          <h3>Selected</h3>
          <h2>{jobs.filter((job) => job.status === 'Selected').length}</h2>
        </div>

        <div className="card rejected-card">
          <h3>Rejected</h3>
          <h2>{jobs.filter((job) => job.status === 'Rejected').length}</h2>
        </div>
      </div>

    <div className="progress-container">
  <h2>Application Progress</h2>

  <div className="progress-info">
    <span>Selection Progress</span>
    <span>{progress}%</span>
  </div>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${progress}%` }}
    ></div>
  </div>

  <p>{selectedCount} out of {totalJobs} applications selected</p>
</div>

      <div className="form-container">
        <h2>Add New Job</h2>

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="date"
          value={dateApplied}
          onChange={(e) => setDateApplied(e.target.value)}
        />

        <textarea
          placeholder="Add Notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

<button onClick={editId ? updateJob : addJob}>
  {editId ? 'Save Changes' : 'Add Job'}
</button>

{editId && (
  <button className="cancel-btn" onClick={() => {
    setCompany('');
    setRole('');
    setLocation('');
    setDateApplied('');
    setNotes('');
    setEditId(null);
  }}>
    Cancel
  </button>
)}
      </div>

      <div className="table-container">
        <h2>My Job Applications</h2>

        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Location</th>
              <th>Date Applied</th>
              <th>Notes</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredJobs.map((job) => ( 
              <tr key={job._id}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td>{job.location}</td>    
                <td>{job.dateApplied}</td>
                <td>{job.notes}</td>           
<td>
  <select
    className={`status-${job.status.toLowerCase()}`}
    value={job.status}
    onChange={(e) =>updateStatus(job._id, e.target.value)
    }
  >
    <option value="Applied">Applied</option>
    <option value="Interview">Interview</option>
    <option value="Selected">Selected</option>
    <option value="Rejected">Rejected</option>
  </select>
</td>

                <td>
                  <button className="edit-btn" onClick={() => editJob(job._id)}>
                   Edit 
                  </button>
                  <button className="delete-btn" onClick={() => deleteJob(job._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {jobs.length === 0 && <p>No jobs added yet.</p>}
      </div>
    </div>
  );
}

export default App;
