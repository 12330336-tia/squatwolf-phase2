import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <div style={{ backgroundColor: '#1e3c72', color: 'white', textAlign: 'center', padding: '20px', marginTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', marginBottom: '10px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
        <Link to="/services" style={{ color: 'white', textDecoration: 'none' }}>Services</Link>
        <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</Link>
      </div>
      <p>© 2025 Squatwolf Sportswear — All rights reserved</p>
      <p>Free shipping on orders over $60</p>
    </div>
  );
}