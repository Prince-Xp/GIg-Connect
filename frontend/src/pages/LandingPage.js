import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// ==================================================
// HELPER COMPONENT FOR DIV HOVER EFFECTS
// ==================================================
const HoverDiv = ({ children, baseStyle, hoverStyle, className }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        ...baseStyle,
        ...(isHovered ? hoverStyle : {}),
        transition: 'all 0.3s ease',
        cursor: 'pointer'
      }}
    >
      {children}
    </div>
  );
};

const LandingPage = () => {
  const [primaryBtnHover, setPrimaryBtnHover] = useState(false);
  const [secondaryBtnHover, setSecondaryBtnHover] = useState(false);
  const [aboutHover, setAboutHover] = useState(false);
  const [faqHover, setFaqHover] = useState(false);

  return (
    <div style={styles.container}>
      
      {/* 1. HERO SECTION (Reverted to Centered Text - No Image) */}
      <section style={styles.hero}>
        <h1 style={styles.title}>
          Find the Perfect <span style={{color: '#3498db'}}>Worker</span> for Your Job
        </h1>
        <p style={styles.subtitle}>
          GigConnect links homeowners and businesses with skilled blue-collar professionals. 
          Secure, fast, and reliable.
        </p>
        
        <div style={styles.buttonGroup}>
          <Link 
            to="/register" 
            onMouseEnter={() => setPrimaryBtnHover(true)}
            onMouseLeave={() => setPrimaryBtnHover(false)}
            style={{
              ...styles.primaryBtn,
              ...(primaryBtnHover ? styles.primaryBtnHover : {})
            }}
          >
            Get Started
          </Link>

          <Link 
            to="/login" 
            onMouseEnter={() => setSecondaryBtnHover(true)}
            onMouseLeave={() => setSecondaryBtnHover(false)}
            style={{
              ...styles.secondaryBtn,
              ...(secondaryBtnHover ? styles.secondaryBtnHover : {})
            }}
          >
            Login
          </Link>
        </div>
      </section>

      {/* 2. TRUST STATS STRIP */}
      <section style={styles.statsStrip}>
        <HoverDiv baseStyle={styles.statItem} hoverStyle={styles.statItemHover}>
            <strong>500+</strong> Jobs Posted
        </HoverDiv>
        <HoverDiv baseStyle={styles.statItem} hoverStyle={styles.statItemHover}>
            <strong>1,200+</strong> Verified Workers
        </HoverDiv>
        <HoverDiv baseStyle={styles.statItem} hoverStyle={styles.statItemHover}>
            <strong>98%</strong> Satisfaction Rate
        </HoverDiv>
      </section>

      {/* 3. POPULAR CATEGORIES */}
      <section style={styles.sectionAlt}>
        <h2 style={styles.sectionTitle}>Popular Categories</h2>
        <div style={styles.categoryGrid}>
          {['Plumber', 'Electrician', 'Carpenter', 'Driver', 'Painter', 'Cleaner'].map((cat) => (
            <HoverDiv key={cat} baseStyle={styles.categoryTag} hoverStyle={styles.categoryTagHover}>
              {cat}
            </HoverDiv>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <div style={styles.stepsGrid}>
          <HoverDiv baseStyle={styles.stepCard} hoverStyle={styles.cardHover}>
            <div style={styles.stepNum}>1</div>
            <h3>Post a Job</h3>
            <p>Describe what you need done, set your budget, and post it for free.</p>
          </HoverDiv>
          <HoverDiv baseStyle={styles.stepCard} hoverStyle={styles.cardHover}>
            <div style={styles.stepNum}>2</div>
            <h3>Choose a Worker</h3>
            <p>Review applicants, check their profiles, and accept the best match.</p>
          </HoverDiv>
          <HoverDiv baseStyle={styles.stepCard} hoverStyle={styles.cardHover}>
            <div style={styles.stepNum}>3</div>
            <h3>Get It Done</h3>
            <p>The worker completes the task. You pay securely and rate their service.</p>
          </HoverDiv>
        </div>
      </section>

      {/* 5. FEATURES SECTION */}
      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>Why Choose Us?</h2>
        <div style={styles.featuresGrid}>
            
            {/* WORKER CARD */}
            <HoverDiv baseStyle={styles.card} hoverStyle={styles.cardHover}>
                <img 
                    src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=400&q=80" 
                    alt="Plumber" 
                    style={styles.cardImage} 
                />
                <h3>For Workers</h3>
                <p>Find local jobs in plumbing, electrical, cleaning, and more. Get paid securely.</p>
            </HoverDiv>

            {/* EMPLOYER CARD */}
            <HoverDiv baseStyle={styles.card} hoverStyle={styles.cardHover}>
                <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" 
                    alt="Homeowner" 
                    style={styles.cardImage} 
                />
                <h3>For Employers</h3>
                <p>Post a job in seconds. Review applicants and hire the best person for the task.</p>
            </HoverDiv>

            {/* SAFETY CARD */}
            <HoverDiv baseStyle={styles.card} hoverStyle={styles.cardHover}>
                <img 
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=400&q=80" 
                    alt="Trust Handshake" 
                    style={styles.cardImage} 
                />
                <h3>Secure & Safe</h3>
                <p>Verified profiles and secure contact exchange ensure a safe experience for everyone.</p>
            </HoverDiv>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p style={{ margin: 0 }}>
          <Link 
            to="/about" 
            onMouseEnter={() => setAboutHover(true)}
            onMouseLeave={() => setAboutHover(false)}
            style={{...styles.footerLink, color: aboutHover ? '#3498db' : '#555'}}
          >
            About Us
          </Link>
          <span style={{color: '#ccc', margin: '0 10px'}}>|</span>
          <Link 
            to="/faq" 
            onMouseEnter={() => setFaqHover(true)}
            onMouseLeave={() => setFaqHover(false)}
            style={{...styles.footerLink, color: faqHover ? '#3498db' : '#555'}}
          >
            FAQ
          </Link>
        </p>
        <p style={styles.copyright}>© 2026 GigConnect. All rights reserved.</p>
      </footer>

    </div>
  );
};

// --- STYLES ---
const styles = {
  container: { fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", color: '#333', textAlign: 'center', display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  
  // REVERTED HERO STYLES (Centered)
  hero: {
    background: 'linear-gradient(135deg, #f0f4f8 0%, #ffffff 100%)',
    padding: '100px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },

  title: { fontSize: '3.5rem', marginBottom: '20px', fontWeight: '800', lineHeight: '1.2', maxWidth: '800px' },
  subtitle: { fontSize: '1.2rem', color: '#666', marginBottom: '40px', lineHeight: '1.6', maxWidth: '600px' },
  buttonGroup: { display: 'flex', gap: '20px' },

  primaryBtn: { background: '#3498db', color: 'white', padding: '15px 40px', borderRadius: '30px', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(52, 152, 219, 0.4)', transition: 'all 0.3s ease' },
  primaryBtnHover: { background: '#2980b9', transform: 'translateY(-3px)', boxShadow: '0 6px 20px rgba(52, 152, 219, 0.6)' },

  secondaryBtn: { background: 'white', color: '#3498db', border: '2px solid #3498db', padding: '13px 40px', borderRadius: '30px', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 'bold', transition: 'all 0.3s ease' },
  secondaryBtnHover: { background: '#eaf6ff', transform: 'translateY(-3px)', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },

  section: { padding: '80px 20px', background: 'white' },
  sectionAlt: { padding: '80px 20px', background: '#f9fafb' },
  sectionTitle: { fontSize: '2rem', marginBottom: '50px', color: '#2c3e50', fontWeight: '700' },

  statsStrip: { background: '#2c3e50', color: 'white', padding: '30px', display: 'flex', justifyContent: 'center', gap: '50px', fontSize: '1.2rem', flexWrap: 'wrap' },
  statItem: { padding: '10px 20px', borderRadius: '8px' },
  statItemHover: { background: 'rgba(255,255,255,0.1)', transform: 'scale(1.05)' },

  categoryGrid: { display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap', maxWidth: '900px', margin: '0 auto' },
  categoryTag: { background: 'white', border: '1px solid #e5e7eb', padding: '15px 30px', borderRadius: '50px', fontSize: '1.1rem', fontWeight: '500', color: '#374151', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' },
  categoryTagHover: { background: '#3498db', color: 'white', borderColor: '#3498db', transform: 'translateY(-3px)', boxShadow: '0 5px 15px rgba(52, 152, 219, 0.3)' },

  stepsGrid: { display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap', maxWidth: '1000px', margin: '0 auto' },
  stepCard: { flex: '1', minWidth: '250px', textAlign: 'left', padding: '30px', background: 'white', borderRadius: '15px', border: '1px solid #eee' },
  stepNum: { background: '#e0f2fe', color: '#0284c7', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '15px' },

  features: { padding: '80px 20px', background: 'white' },
  featuresGrid: { display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' },
  
  card: { background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', maxWidth: '300px', textAlign: 'center', border: '1px solid #eee' },
  cardHover: { transform: 'translateY(-10px)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' },
  
  cardImage: { width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '20px' },

  footer: { marginTop: 'auto', padding: '30px 20px', borderTop: '1px solid #eee', background: '#f9f9f9', textAlign: 'center' },
  footerLink: { margin: '0 10px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1rem', transition: 'color 0.3s ease' },
  copyright: { fontSize: '0.85rem', color: '#999', marginTop: '15px' }
};

export default LandingPage;