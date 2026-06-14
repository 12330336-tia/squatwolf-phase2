import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar({ onCartClick }) {
  const { totalItems } = useCart();
  return (
    <div style={{ backgroundColor: '#1e3c72', padding: '10px', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>🏠 HOME</Link>
        <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>📖 ABOUT</Link>
        <Link to="/services" style={{ color: 'white', textDecoration: 'none' }}>⚙️ SERVICES</Link>
        <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>📧 CONTACT</Link>
        <button onClick={onCartClick} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px' }}>
          🛒 CART ({totalItems})
        </button>
      </div>
    </div>
  );
}