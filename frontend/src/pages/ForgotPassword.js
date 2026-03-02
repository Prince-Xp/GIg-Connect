import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [answer, setAnswer] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const navigate = useNavigate();

    const handleReset = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/reset-password', {
                email,
                securityAnswer: answer,
                newPassword
            });
            alert(res.data.message);
            navigate('/login'); // Send them back to login on success
        } catch (err) {
            alert(err.response?.data?.message || "Error resetting password");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2>Reset Password</h2>
                <p>Enter your email and security answer ("myfirstpet") to reset.</p>
                <form onSubmit={handleReset} style={styles.form}>
                    <input 
                        type="email" placeholder="Email Address" required
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                    />
                    <input 
                        type="text" placeholder="Security Answer (Default: myfirstpet)" required
                        value={answer} onChange={(e) => setAnswer(e.target.value)}
                        style={styles.input}
                    />
                    <input 
                        type="password" placeholder="New Password" required
                        value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                        style={styles.input}
                    />
                    <button type="submit" style={styles.btn}>Reset Password</button>
                </form>
                <Link to="/login" style={styles.link}>Back to Login</Link>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', justifyContent: 'center', marginTop: '50px' },
    card: { width: '350px', padding: '30px', border: '1px solid #ddd', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' },
    input: { padding: '10px', border: '1px solid #ccc', borderRadius: '5px' },
    btn: { padding: '10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
    link: { display: 'block', marginTop: '15px', textAlign: 'center', color: '#3498db', textDecoration: 'none' }
};

export default ForgotPassword;