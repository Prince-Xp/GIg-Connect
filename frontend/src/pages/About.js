import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>About GigConnect</h1>
        <p style={styles.lead}>
          Bridging the gap between skilled professionals and the people who need them.
        </p>
        
        <hr style={styles.divider} />

        <h3 style={styles.subtitle}>Who We Are</h3>
        <p style={styles.text}>
          GigConnect is a dedicated platform designed to help blue-collar workers—plumbers, electricians, carpenters, drivers, and more—find consistent, secure employment. We believe that finding work should be simple, transparent, and safe.
        </p>

        <h3 style={styles.subtitle}>Our Mission</h3>
        <p style={styles.text}>
          Our mission is to empower local workers by connecting them directly with employers, eliminating middlemen, and ensuring fair wages for hard work.
        </p>

        <div style={{marginTop: '30px'}}>
            <Link to="/" style={styles.btn}>Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', background: '#f4f7f6', minHeight: '100vh', display: 'flex', justifyContent: 'center' },
  card: { background: 'white', maxWidth: '800px', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  title: { color: '#2c3e50', marginBottom: '10px' },
  lead: { fontSize: '1.2rem', color: '#7f8c8d', marginBottom: '20px' },
  divider: { border: '0', borderTop: '1px solid #eee', margin: '20px 0' },
  subtitle: { color: '#3498db', marginTop: '20px', marginBottom: '10px' },
  text: { lineHeight: '1.6', color: '#555' },
  btn: { textDecoration: 'none', background: '#2c3e50', color: 'white', padding: '10px 20px', borderRadius: '5px', fontWeight: 'bold' }
};

export default About;