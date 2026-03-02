import React, { useState } from 'react';

const JobCard = ({ job, isEmployer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false); // 1. New State for Hover

  return (
    <div 
      className="job-card-container" 
      
      // 2. Add Mouse Events to track hover
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}

      style={{ 
        // Base Styles
        border: isHovered ? '1px solid #007bff' : '1px solid #e5e7eb', // Blue border on hover
        padding: '15px', 
        borderRadius: '8px 8px 0 0', 
        background: 'white',
        height: 'auto', 
        display: 'block',
        
        // 3. HOVER TRANSITION EFFECTS
        cursor: 'pointer',
        transition: 'all 0.3s ease', // Smooth animation
        transform: isHovered ? 'translateY(-5px)' : 'none', // Moves card up
        boxShadow: isHovered ? '0 10px 25px rgba(0,0,0,0.15)' : 'none' // Adds shadow
    }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{job.title}</h3>
        <span style={{ background: '#e0f2fe', color: '#0284c7', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
          {job.category}
        </span>
      </div>

      <p style={{ margin: 0, fontSize: '0.9rem', color: '#666', marginBottom: '10px' }}>
         {isOpen ? job.description : `${job.description.substring(0, 60)}...`}
      </p>

      {/* Price & Toggle Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f3f4f6', paddingTop: '10px' }}>
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>${job.budget}</h2>
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            style={{ padding: '6px 12px', cursor: 'pointer', border: '1px solid #ccc', background: 'white', borderRadius: '4px', fontSize: '0.9rem' }}
          >
            {isOpen ? "Hide Details" : "Details"}
          </button>
          
          {job.status === "Accepted" && (
             <button style={{ padding: '6px 12px', background: '#dcfce7', color: '#166534', border: 'none', borderRadius: '4px', fontWeight: 'bold', fontSize: '0.8rem' }}>
               ✓ Accepted
             </button>
          )}
        </div>
      </div>

      {/* DETAILS SECTION */}
      {isOpen && (
        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
          <p style={{fontSize: '0.9rem', marginBottom: '10px'}}><strong>📍 Location:</strong> {job.location}</p>
          
          <div style={{ fontSize: '0.9rem' }}>
            <strong>Full Description:</strong>
            <p style={{ marginTop: '5px', color: '#374151' }}>{job.fullDescription || job.description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobCard;