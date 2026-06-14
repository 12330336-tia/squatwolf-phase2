import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };
  return (
    <div style={{ width: '80%', margin: '40px auto', background: 'white', padding: '30px', borderRadius: '10px' }}>
      <h2>Contact Us</h2>
      {submitted && <p style={{ color: 'green' }}>Message sent!</p>}
      <form onSubmit={handleSubmit}>
        <label>Name:</label><input type="text" required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} /><br />
        <label>Email:</label><input type="email" required style={{ width: '100%', marginBottom: '10px', padding: '8px' }} /><br />
        <label>Message:</label><textarea rows="4" style={{ width: '100%', padding: '8px' }}></textarea><br />
        <button type="submit" style={{ background: '#1e3c72', color: 'white', padding: '10px 20px', marginTop: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Send</button>
      </form>
    </div>
  );
}