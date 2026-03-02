import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
// 1. We import the component you created
import JobCard from '../pages/components/JobCard.js';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const userId = localStorage.getItem('userId'); 

  // --- FETCH JOBS ---
  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/jobs/posted-by/${userId}`);
        setJobs(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setLoading(false);
      }
    };

    if(userId) fetchMyJobs();
  }, [userId]);

  // --- DELETE FUNCTION ---
  const handleDelete = async (jobId) => {
    if(!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/jobs/${jobId}`);
      setJobs(jobs.filter(job => job._id !== jobId));
      alert("Job deleted successfully");
    } catch (err) {
      alert("Failed to delete job");
    }
  };

  if (loading) return <div style={{padding: '40px'}}>Loading your jobs...</div>;

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: 'auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h2>My Posted Jobs</h2>
          <p style={{ color: '#666' }}>Manage your listings</p>
        </div>
        <Link to="/post-job" style={styles.createBtn}>+ Post New Job</Link>
      </div>

      {/* Job List */}
      {jobs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px', border: '1px dashed #ccc', borderRadius: '8px' }}>
          <h3>No jobs posted yet.</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px', alignItems: 'start'}}>
          {jobs.map((job) => (
            // WRAPPER DIV FOR CARD + BUTTONS
            <div key={job._id} style={{ display: 'flex', flexDirection: 'column' }}>
              
              {/* 2. USE THE COMPONENT (Handles the visuals & details toggle) */}
              <JobCard job={job} isEmployer={true} />

              {/* 3. ADD THE ACTION BUTTONS BELOW THE CARD */}
              <div style={styles.actionFooter}>
                <span style={{ fontSize: '12px', color: '#666' }}>
                    Posted on: {new Date(job.createdAt).toLocaleDateString()}
                </span>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                    <Link to={`/edit-job/${job._id}`} style={styles.editBtn}>Edit</Link>
                    <button onClick={() => handleDelete(job._id)} style={styles.deleteBtn}>
                        Delete
                    </button>
                </div>
              </div>
            
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- STYLES ---
const styles = {
  createBtn: {
    backgroundColor: '#007bff', color: 'white', padding: '10px 20px', 
    textDecoration: 'none', borderRadius: '5px', fontWeight: 'bold'
  },
  // New style for the footer containing Edit/Delete buttons
  actionFooter: {
    marginTop: '-16px', // Pulls it up to touch the card
    padding: '15px', 
    backgroundColor: '#f8f9fa', 
    border: '1px solid #e0e0e0', 
    borderTop: 'none', 
    borderRadius: '0 0 8px 8px', // Rounded corners only at bottom
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center'
  },
  editBtn: {
    padding: '6px 15px', backgroundColor: '#e2e8f0', color: '#334155',
    textDecoration: 'none', borderRadius: '4px', fontSize: '14px', fontWeight: 'bold'
  },
  deleteBtn: {
    padding: '6px 15px', backgroundColor: '#fee2e2', color: '#dc2626',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold'
  }
};

export default Dashboard;