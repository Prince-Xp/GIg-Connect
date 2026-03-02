import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../App.css'; 

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Get User Data
  const userRole = localStorage.getItem("userRole");
  const userName = localStorage.getItem("userName");
  const userId = localStorage.getItem("userId");
  const isLoggedIn = Boolean(userId);
  const isEmployer = userRole === "client" || userRole === "employer";

  // --- FETCH JOBS ---
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/jobs/all");
        // Sort by newest first
        const sortedList = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        if (isEmployer) {
          // Filter to show only my jobs
          const myJobs = sortedList.filter(job => {
             const poster = job.postedBy || job.employerId;
             const posterId = poster?._id ? poster._id : poster;
             return String(posterId) === String(userId);
          });
          setJobs(myJobs);
        } else {
          setJobs(sortedList);
        }
      } catch (err) {
        console.error("Error fetching jobs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [isLoggedIn, isEmployer, userId]);

  // --- HANDLERS (Passed down to the card) ---
  const handleApply = async (jobId) => {
    if (!isLoggedIn) return alert("Please login.");
    if(!window.confirm("Apply for this job?")) return;

    try {
      await axios.post(`http://localhost:5000/api/jobs/apply/${jobId}`, { userId });
      alert("✅ Applied successfully!");
      // Update UI instantly
      setJobs(prevJobs => prevJobs.map(job => {
        if (job._id === jobId) {
          return { ...job, applicants: [...job.applicants, { workerId: { _id: userId }, status: 'pending' }] };
        }
        return job;
      }));
    } catch (err) {
      alert(err.response?.data?.message || "Failed.");
    }
  };

  const handleAccept = async (jobId, applicantId) => {
    try {
      await axios.post(`http://localhost:5000/api/jobs/accept`, { jobId, applicantId });
      updateApplicantStatus(jobId, applicantId, 'accepted');
    } catch (err) {
      alert("Failed to accept.");
    }
  };

  const handleReject = async (jobId, applicantId) => {
    if(!window.confirm("Reject this applicant?")) return;
    try {
      await axios.post(`http://localhost:5000/api/jobs/reject`, { jobId, applicantId });
      updateApplicantStatus(jobId, applicantId, 'rejected');
    } catch (err) {
      alert("Failed to reject.");
    }
  };

  const updateApplicantStatus = (jobId, applicantId, newStatus) => {
    setJobs(prevJobs => prevJobs.map(job => {
      if (job._id === jobId) {
        const updatedApplicants = job.applicants.map(app => {
          if (app._id === applicantId) return { ...app, status: newStatus };
          return app;
        });
        return { ...job, applicants: updatedApplicants };
      }
      return job;
    }));
  };

  // --- RENDER LOGIN PROMPT ---
  if (!isLoggedIn) {
    return (
      <div style={{display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f3f4f6"}}>
         <div style={{textAlign: "center", padding: "40px", background: "white", borderRadius: "12px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)"}}>
            <h1 style={{fontSize: "2.5rem", color: "#111827", marginBottom: "20px"}}>GigConnect</h1>
            <p style={{color: "#6b7280", marginBottom: "30px"}}>The professional platform for secure work.</p>
            <Link to="/login" className="btn-primary">Login to Continue</Link>
         </div>
      </div>
    );
  }

  // --- MAIN RENDER ---
  return (
    <div className="dashboard-container">
      <header className="dash-header">
        <div>
          <h1 className="dash-title">{isEmployer ? "Employer Dashboard" : "Find Work"}</h1>
          <p className="dash-subtitle">Welcome back, {userName}</p>
        </div>
        {isEmployer && <Link to="/post-job" className="btn-create">+ Post New Job</Link>}
      </header>

      <section>
        {loading ? <p>Loading...</p> : jobs.length === 0 ? <p>No jobs found.</p> : (
          /* FIX: Added alignItems: 'start' to prevent grid stretching */
          <div className="grid" style={{ display: 'grid', gap: '20px', alignItems: 'start' }}>
            {jobs.map((job) => (
              /* WE USE THE SUB-COMPONENT HERE */
              <HomeJobCard 
                key={job._id} 
                job={job} 
                userId={userId} 
                isEmployer={isEmployer}
                onApply={handleApply}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
// ==========================================
// SUB-COMPONENT: HANDLES ITS OWN "OPEN" STATE
// ==========================================
const HomeJobCard = ({ job, userId, isEmployer, onApply, onAccept, onReject }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Check if I (the current user) have applied
  const myApplication = job.applicants.find(app => {
     const idToCheck = app.workerId?._id || app.workerId || app;
     return String(idToCheck) === String(userId);
  });

  const employerName = job.postedBy?.name || "Unknown Employer";
  const employerPhone = job.postedBy?.phone || "No phone available";
  const employerEmail = job.postedBy?.email || "No email";

  return (
    <div 
      className="job-card" 
      style={{ 
        alignSelf: 'start',
        
        // --- 1. THE SHAPE FIX ---
        // Changed from 320px to 220px to make it a RECTANGLE
        height: isOpen ? 'auto' : '220px', 
        
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      {/* --- TOP SECTION --- */}
      <div>
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px"}}>
          <h3 className="job-title" style={{margin:0, fontSize: '1.1rem'}}>{job.title}</h3>
          <span className="badge" style={{fontSize: '0.7rem', padding: '2px 6px'}}>{job.category}</span>
        </div>
        
        <p className="description" style={{margin:0, fontSize: '0.9rem', color: '#666'}}>
          {/* Reduced preview text to 60 chars to fit the shorter rectangle */}
          {isOpen ? job.description : `${job.description.substring(0, 60)}...`}
        </p>
      </div>
      
      {/* --- BOTTOM SECTION --- */}
      <div>
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #f3f4f6", paddingTop: "12px", marginTop: "10px"}}>
          <div className="budget" style={{fontSize: '1.2rem'}}>${job.budget}</div>

          <div style={{display: 'flex', gap: '8px'}}>
            <button className="btn-details" onClick={() => setIsOpen(!isOpen)} style={{padding: '6px 12px'}}>
              {isOpen ? "Hide" : "Details"}
            </button>

            {isEmployer ? (
              <span style={{fontSize: "0.8rem", color: "#6b7280", fontWeight: "600", alignSelf: "center"}}>
                {job.applicants.length} Applicants
              </span>
            ) : (
               !myApplication ? (
                 <button className="btn-apply" onClick={() => onApply(job._id)} style={{padding: '6px 12px'}}>Apply</button>
               ) : myApplication.status === 'rejected' ? (
                 <span className="status-rejected">Rejected</span>
               ) : myApplication.status === 'accepted' ? (
                 <span className="status-accepted">✓ Accepted</span>
               ) : (
                 <button className="btn-apply btn-applied" disabled>Applied</button>
               )
            )}
          </div>
        </div>

        {/* --- EXPANDED DETAILS SECTION --- */}
        {isOpen && (
          <div className="details-container">
            
            {/* GENERAL INFO */}
            <div className="info-block">
                 <p><strong>📍 Location:</strong> {job.location}</p>
                 
                 {isEmployer || (myApplication && myApplication.status === 'accepted') ? (
                    <>
                      <p><strong>👤 Employer:</strong> {employerName} {isEmployer && "(You)"}</p>
                      <p><strong>📧 Email:</strong> <a href={`mailto:${employerEmail}`} style={{color: '#2563eb'}}>{employerEmail}</a></p>
                      <p><strong>📞 Phone:</strong> {employerPhone}</p>
                    </>
                 ) : (
                    <p style={{fontSize:'0.85rem', color:'#d97706', background:'#fffbeb', padding:'5px', marginTop:'5px'}}>
                      🔒 Contact details hidden until accepted.
                    </p>
                 )}

                 <div style={{marginTop: "10px", background: "#f9fafb", padding: "10px", borderRadius: "8px", fontSize: "0.9rem"}}>
                   <strong>Full Description:</strong><br/>
                   {job.description}
                 </div>
            </div>

            {/* APPLICANT LIST (Employer Only) */}
            {isEmployer && (
              <div style={{marginTop: "20px", paddingTop: "15px", borderTop: "1px dashed #e5e7eb"}}>
                <h4 style={{marginTop: 0, fontSize: "1rem", color: "#374151"}}>Applicants Management</h4>
                {job.applicants.length === 0 ? <p style={{color:'#9ca3af', fontSize: '0.9rem'}}>No applicants yet.</p> : (
                    <ul style={{listStyle: "none", padding: 0}}>
                        {job.applicants.map((app) => {
                            const worker = app.workerId; 
                            if(!worker) return null;
                            return (
                                <li key={app._id} style={{display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f3f4f6"}}>
                                    <div>
                                        <div style={{fontWeight: "600", color: "#1f2937"}}>{worker.name}</div>
                                        <div style={{fontSize: "0.85rem", color: "#6b7280"}}>{worker.email}</div>
                                    </div>
                                    <div style={{display: "flex", gap: "8px"}}>
                                        {app.status === 'accepted' ? <span className="status-accepted">Accepted</span> : 
                                         app.status === 'rejected' ? <span className="status-rejected">Rejected</span> : (
                                          <>
                                              <button onClick={() => onAccept(job._id, app._id)} style={{background: "#dcfce7", color: "#166534", border:"none", padding: "4px 8px", borderRadius: "4px", fontSize: "0.75rem", fontWeight:"bold"}}>Accept</button>
                                              <button onClick={() => onReject(job._id, app._id)} style={{background: "#fee2e2", color: "#991b1b", border:"none", padding: "4px 8px", borderRadius: "4px", fontSize: "0.75rem", fontWeight:"bold"}}>Reject</button>
                                          </>
                                        )}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default Home;