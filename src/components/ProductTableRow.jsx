import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductTableRow({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const { addToCart } = useCart();

  return (
    <tr>
      <td className="product-cell">
        <b>{product.name}</b><br /><br />
        <img src={product.img} alt={product.name} style={{ height: '100px', width: 'auto' }} />
        <br /><small><i>{product.smallText || ''}</i></small>
      </td>
      <td>
        {product.desc}
        {product.badge === 'bestseller' && <span style={{ backgroundColor: 'yellow', padding: '2px 4px' }}> 🔥 bestseller</span>}
      </td>
      <td className="price-cell">
        {product.oldPrice && <><del>{product.oldPrice}</del><br /></>}
        <span className="current-price"><strong>${product.price.toFixed(2)}</strong></span>
      </td>
      <td className="size-cell">
        <select value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
          {product.sizes.map(sz => <option key={sz}>{sz}</option>)}
        </select>
        <br />
        <button
          onClick={() => addToCart(product, selectedSize)}
          style={{ marginTop: '8px', padding: '4px 8px', background: '#1e3c72', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add to Cart
        </button>
      </td>
    </tr>
  );
}