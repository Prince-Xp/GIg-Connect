import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditJob = () => {
    const { id } = useParams(); // Get the ID from the URL
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        title: '',
        category: '',
        budget: '',
        location: '',
        description: ''
    });

    // 1. Fetch existing job details when page loads
    useEffect(() => {
        axios.get(`http://localhost:5000/api/jobs/find/${id}`)
            .then(res => {
                setFormData({
                    title: res.data.title,
                    category: res.data.category,
                    budget: res.data.budget,
                    location: res.data.location,
                    description: res.data.description
                });
            })
            .catch(err => console.error("Error fetching job:", err));
    }, [id]);

    // 2. Handle Input Changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 3. Handle Update Submission
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/jobs/update/${id}`, formData);
            alert("Job Updated Successfully!");
            navigate('/dashboard'); // Go back to dashboard
        } catch (err) {
            console.error(err);
            alert("Update Failed");
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Edit Job Details</h2>
            <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                
                {/* 1. Job Title */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={styles.label}>Job Title</label>
                    <input name="title" value={formData.title} onChange={handleChange} style={styles.input} required />
                </div>
                
                {/* 2. Category */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={styles.label}>Category</label>
                    <select name="category" value={formData.category} onChange={handleChange} style={styles.input}>
                        <option value="Plumber">Plumber</option>
                        <option value="Electrician">Electrician</option>
                        <option value="Driver">Driver</option>
                        <option value="Carpenter">Carpenter</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                {/* 3. Location */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={styles.label}>Location</label>
                    <input name="location" value={formData.location} onChange={handleChange} style={styles.input} required />
                </div>

                {/* 4. Budget */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={styles.label}>Budget ($)</label>
                    <input name="budget" value={formData.budget} onChange={handleChange} style={styles.input} required />
                </div>
                
                {/* 5. Description */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <label style={styles.label}>Job Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows="4" style={styles.input} required />
                </div>

                <button type="submit" style={styles.btn}>Save Changes</button>
                <button type="button" onClick={() => navigate('/dashboard')} style={styles.cancelBtn}>Cancel</button>
            </form>
        </div>
    );
};

const styles = {
    label: { marginBottom: '5px', fontWeight: 'bold', color: '#333' },
    input: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc' },
    btn: { padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
    cancelBtn: { padding: '10px', background: '#ccc', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer' }
};

export default EditJob;