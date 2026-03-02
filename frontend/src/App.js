import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home'; 
import PostJob from './pages/PostJob';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import ForgotPassword from './pages/ForgotPassword';
import EditJob from './pages/EditJob'; 
import LandingPage from './pages/LandingPage'; // <--- 1. NEW IMPORT
import About from './pages/About';
import FAQ from './pages/FAQ';

// ==========================================
// 1. HELPER COMPONENT: ANIMATED TEXT LINK
// ==========================================
const NavLink = ({ to, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={to}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        color: isHovered ? '#3498db' : 'white', 
        textDecoration: 'none',
        fontSize: '1rem',
        fontWeight: '500',
        transition: 'all 0.3s ease',
        transform: isHovered ? 'scale(1.1)' : 'scale(1)', 
        display: 'inline-block',
        position: 'relative',
        padding: '5px 0'
      }}
    >
      {children}
      <span style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: isHovered ? '100%' : '0%', 
        height: '2px',
        backgroundColor: '#3498db', 
        transition: 'width 0.3s ease'
      }} />
    </Link>
  );
};

// ==========================================
// 2. HELPER COMPONENT: REGISTER BUTTON
// ==========================================
const NavButtonLink = ({ to, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={to}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isHovered ? '#2980b9' : '#3498db', 
        padding: '8px 15px',
        borderRadius: '5px',
        color: 'white',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
        transform: isHovered ? 'scale(1.05)' : 'scale(1)', 
        boxShadow: isHovered ? '0 4px 15px rgba(52, 152, 219, 0.4)' : 'none', 
        display: 'inline-block',
        fontWeight: 'bold'
      }}
    >
      {children}
    </Link>
  );
};

// ==========================================
// 3. MAIN APP COMPONENT
// ==========================================
function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [logoutHover, setLogoutHover] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    const name = localStorage.getItem('userName');
    const userId = localStorage.getItem('userId');
    if (role && name && userId) {
      setUser({ role, name, id: userId });
    }
    setTimeout(() => setIsLoading(false), 500); 
  }, []);

  if (isLoading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={{ marginTop: '15px', color: '#2c3e50', fontWeight: '500' }}>
          Connecting to GigConnect...
        </p>
      </div>
    ); 
  }

  const logout = () => {
    localStorage.clear();
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <Router>
      <nav style={styles.nav}>
        <div style={styles.logo}>GigConnect</div>
        
        <div style={styles.links}>
          
          {/* 2. LOGIC CHANGE: 
              If user is logged out -> Show "Home" (Landing Page)
              If user is logged in -> Show "Job Feed" (Actual App) 
          */}
          {!user ? (
            <>
              <NavLink to="/">Home</NavLink>
              <NavLink to="/login">Login</NavLink>
              <NavButtonLink to="/register">Register</NavButtonLink>
            </>
          ) : (
            <>
              <NavLink to="/">Job Feed</NavLink> {/* Renamed for clarity */}
              
              {user.role === 'employer' && (
                <>
                  <NavLink to="/post-job">Post Job</NavLink>
                  <NavLink to="/dashboard">My Posted Jobs</NavLink>
                </>
              )}
              <NavLink to="/profile">My Profile</NavLink>
              
              <span style={styles.user}>Hi, {user.name}</span>
              
              <button 
                onClick={logout} 
                onMouseEnter={() => setLogoutHover(true)}
                onMouseLeave={() => setLogoutHover(false)}
                style={{
                  ...styles.logoutBtn,
                  background: logoutHover ? '#c0392b' : '#e74c3c', 
                  transform: logoutHover ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: logoutHover ? '0 2px 8px rgba(231, 76, 60, 0.4)' : 'none'
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      <Routes>
        {/* 3. CRITICAL ROUTE CHANGE: 
            If user exists -> Show <Home /> (Feed)
            If no user -> Show <LandingPage /> 
        */}
        <Route path="/" element={user ? <Home /> : <LandingPage />} />
        
        <Route path="/login" element={<Login onLoginSuccess={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/post-job" element={user?.role === 'employer' ? <PostJob /> : <Navigate to="/login" />} />
        <Route path="/dashboard" element={user?.role === 'employer' ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/edit-job/:id" element={<EditJob />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<FAQ />} /> 
      </Routes>
    </Router>
  );
}

const styles = {
  nav: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    padding: '15px 40px', 
    background: '#2c3e50', 
    color: 'white', 
    alignItems: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
  },
  logo: { 
    fontSize: '1.8rem', 
    fontWeight: 'bold', 
    letterSpacing: '1px',
    cursor: 'pointer'
  },
  links: { 
    display: 'flex', 
    gap: '25px', 
    alignItems: 'center' 
  },
  user: { 
    fontSize: '0.95rem', 
    color: '#bdc3c7', 
    borderLeft: '1px solid #7f8c8d', 
    paddingLeft: '15px' 
  },
  logoutBtn: { 
    border: 'none', 
    color: 'white', 
    padding: '8px 15px', 
    borderRadius: '4px', 
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f4f7f6'
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #bdc3c7',
    borderTop: '5px solid #3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  }
};

export default App;