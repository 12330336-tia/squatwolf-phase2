import { useCart } from '../context/CartContext';

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeItem, totalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, right: 0, width: '350px', height: '100%',
      background: 'white', boxShadow: '-2px 0 10px rgba(0,0,0,0.2)',
      zIndex: 1000, padding: '20px', overflowY: 'auto'
    }}>
      <button onClick={onClose} style={{ float: 'right', fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
      <h2>Your Cart</h2>
      {cartItems.length === 0 && <p>Cart is empty</p>}
      {cartItems.map((item, idx) => (
        <div key={`${item.id}-${item.size}`} style={{ borderBottom: '1px solid #ccc', marginBottom: '10px', paddingBottom: '10px' }}>
          <img src={item.img} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover' }} />
          <div><strong>{item.name}</strong> (Size: {item.size})</div>
          <div>${item.price} x {item.quantity}</div>
          <button onClick={() => updateQuantity(item.id, item.size, -1)}>-</button>
          <button onClick={() => updateQuantity(item.id, item.size, 1)}>+</button>
          <button onClick={() => removeItem(item.id, item.size)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
      <button style={{ background: '#c7a251', padding: '10px', width: '100%', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Checkout (demo)</button>
    </div>
  );
}