import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css'; // Importing the new styles

const Register = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        password: '',
        phone: '', // Added Phone Field
        role: 'worker' 
    });
    
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert("✅ Registration Successful! Please Login.");
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.message || "Registration failed. Email might already be taken.");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Create Account</h2>
                <p className="auth-subtitle">Join GigConnect today</p>
                
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input 
                            name="name" 
                            type="text" 
                            className="form-input" 
                            placeholder="John Doe" 
                            value={formData.name}
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input 
                            name="email" 
                            type="email" 
                            className="form-input" 
                            placeholder="name@example.com" 
                            value={formData.email}
                            onChange={handleChange} 
                            required 
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input 
                            name="phone" 
                            type="text" 
                            className="form-input" 
                            placeholder="+1 234 567 890" 
                            value={formData.phone}
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input 
                            name="password" 
                            type="password" 
                            className="form-input" 
                            placeholder="••••••••" 
                            value={formData.password}
                            onChange={handleChange} 
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label">I want to...</label>
                        <select 
                            name="role" 
                            className="form-input" 
                            value={formData.role} 
                            onChange={handleChange}
                        >
                            <option value="worker">Find Work (Worker)</option>
                            <option value="employer">Hire People (Employer)</option>
                        </select>
                    </div>

                    <button type="submit" className="btn-primary" style={{width: '100%'}}>
                        Sign Up
                    </button>
                </form>
                
                <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#6b7280' }}>
                    Already have an account? <Link to="/login" className="auth-link">Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;