import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css'; 

const Login = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            
            // Save user data
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('userRole', res.data.role);
            localStorage.setItem('userName', res.data.name);
            localStorage.setItem('userId', res.data.userId);

            // Update App state
            if (onLoginSuccess) {
                onLoginSuccess({ role: res.data.role, name: res.data.name, id: res.data.userId });
            }
            
            alert("Login Successful");
            navigate('/');
            window.location.reload();
        } catch (err) {
            alert(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2 className="auth-title">Login to GigConnect</h2>
                <p className="auth-subtitle">Welcome back! Please login to continue.</p>
                
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input 
                            type="email" 
                            className="form-input"
                            placeholder="name@example.com" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input 
                            type="password" 
                            className="form-input"
                            placeholder="••••••••" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required
                        />
                    </div>

                    <button type="submit" className="btn-primary" style={{width: '100%'}}>
                        Login
                    </button>
                </form>

                {/* --- FOOTER ALIGNMENT FIX --- */}
                <div style={{ 
                    marginTop: '20px', 
                    display: 'flex',                 // Enables Flexbox
                    justifyContent: 'space-between', // Pushes items to Left & Right edges
                    alignItems: 'center',            // Ensures they are vertically centered
                    width: '100%'                    // Takes full width
                }}>
                    {/* Left Side: Register */}
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                        New User? <Link to="/register" className="auth-link">Register here</Link>
                    </p>
                    
                    {/* Right Side: Forgot Password */}
                    <Link to="/forgot-password" style={{ margin:0,fontSize: '0.9rem', color: '#ef4444', textDecoration: 'none', fontWeight: '500' }}>
                        Forgot Password?
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;