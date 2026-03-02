import React from 'react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const faqs = [
    {
      q: "Is GigConnect free to use?",
      a: "Yes! It is completely free for workers to create a profile and for employers to post jobs."
    },
    {
      q: "How do I contact a worker?",
      a: "Once a worker applies to your job, you can accept their application. After acceptance, their phone number and email will be revealed to you."
    },
    {
      q: "Can I post multiple jobs?",
      a: "Absolutely. As an employer, you can post as many jobs as you need and manage them all from your dashboard."
    },
    {
      q: "How do I edit my job post?",
      a: "Go to your Dashboard, find the job card, and click the 'Edit' button to update details like budget or description."
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Frequently Asked Questions</h1>
        
        <div style={styles.list}>
          {faqs.map((item, index) => (
            <div key={index} style={styles.item}>
              <h3 style={styles.question}>{item.q}</h3>
              <p style={styles.answer}>{item.a}</p>
            </div>
          ))}
        </div>

        <div style={{marginTop: '30px'}}>
            <Link to="/" style={styles.btn}>Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', background: '#f4f7f6', minHeight: '100vh', display: 'flex', justifyContent: 'center' },
  card: { background: 'white', maxWidth: '800px', width: '100%', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  title: { color: '#2c3e50', marginBottom: '30px', textAlign: 'center' },
  list: { display: 'flex', flexDirection: 'column', gap: '20px' },
  item: { borderBottom: '1px solid #eee', paddingBottom: '15px' },
  question: { color: '#3498db', marginBottom: '8px', fontSize: '1.1rem' },
  answer: { color: '#555', lineHeight: '1.5', margin: 0 },
  btn: { textDecoration: 'none', background: '#2c3e50', color: 'white', padding: '10px 20px', borderRadius: '5px', fontWeight: 'bold' }
};

export default FAQ;