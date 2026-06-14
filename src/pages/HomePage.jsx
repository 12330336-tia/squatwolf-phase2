import { products } from '../productsData';
import ProductTableRow from '../components/ProductTableRow';
import CountdownTimer from '../components/CountdownTimer';

export default function HomePage() {
  return (
    <div>
      <div align="center">
        <h1><span style={{ color: '#010f0f' }}>🐺 Squatwolf</span> <span style={{ color: '#0c0702' }}>Sportswear</span></h1>
        <p><strong><em><u>Engineered for champions,</u></em></strong> uncompromising quality, sustainable materials, worldwide shipping🌍</p>
       <hr width="70%" size="4" noshade="true" />
        <p align="center">
          <a href="#collection">🔥 SHOP NOW</a>&nbsp;&nbsp;|&nbsp;&nbsp;
          <a href="#offers">⚡ LIMITED OFFERS</a>&nbsp;&nbsp;|&nbsp;&nbsp;
          <a href="#contact">📧 CONTACT US</a>&nbsp;&nbsp;|&nbsp;&nbsp;
          <a href="mailto:support@squatwolfsportswear.com">✉️ EMAIL SUPPORT</a>
        </p>
      <hr width="50%" size="7" noshade="true" />
      </div>

      <a name="collection"></a>
      <h2 align="center">⭐ <u>BESTSELLING COLLECTION</u> ⭐</h2>
      <p align="center"><i>Precision engineered · 4‑way stretch · quick‑dry fabric</i></p>

      <table border="2" align="center" width="90%" cellPadding="12" cellSpacing="5" bgcolor="#ffffff" bordercolor="#1e3c72" frame="box" rules="all">
        <caption align="top"><big><b>🏆 TOP PERFORMANCE GEAR</b></big></caption>
        <thead>
          <tr bgcolor="#1e3c72" align="center">
            <th width="25%">🔥 ITEM</th>
            <th width="45%">DESCRIPTION</th>
            <th width="15%">PRICE (USD)</th>
            <th width="15%">SIZES / ACTION</th>
          </tr>
        </thead>
        <tbody>
          {products.map(prod => <ProductTableRow key={prod.id} product={prod} />)}
          <tr>
            <td colSpan="4" align="center" bgcolor="#e6f2ff">
              <b>🎯 BUNDLE OFFER:</b> Buy any 1 item & get the second <u>15% OFF</u> + free shipping &nbsp;🎯
            </td>
          </tr>
        </tbody>
      </table>

      <a name="offers"></a>
      <div align="center" style={{ backgroundColor: '#ffe6cc', padding: '15px', width: '80%', margin: '20px auto', borderRadius: '10px' }}>
        <h2>⚡ <u>FLASH SALE + EXCLUSIVE DEALS</u> ⚡</h2>
        <p><b>Use code:</b> <big><strong>Squatwolf20</strong></big> at checkout → <strong>20% OFF</strong> on orders $100+</p>
        <p>🕒 Offer ends: <del>April 30</del> <ins>May 5</ins> (extended!)</p>
        <CountdownTimer />
      </div>

      <div align="left" style={{ marginLeft: '10%', marginRight: '10%', backgroundColor: 'white', padding: '20px', borderRadius: '10px' }}>
        <h3>📏 <u>SIZE GUIDE – MEN / WOMEN (unisex fit)</u></h3>
        <ul type="square">
          <li><b>Men's tops & bottoms</b>
            <ul><li>S: Chest 36-38" / Waist 28-30"</li><li>M: Chest 39-41" / Waist 31-33"</li><li>L: Chest 42-44" / Waist 34-36"</li><li>XL: Chest 45-48" / Waist 37-40"</li></ul>
          </li>
          <li><b>Women's leggings & tops</b>
            <ul><li>XS: 0-2 (Waist 23-24")</li><li>S: 4-6 (Waist 25-27")</li><li>M: 8-10 (Waist 28-30")</li><li>L: 12-14 (Waist 31-33")</li></ul>
          </li>
        </ul>
      </div>

      <a name="contact"></a>
      <div align="center">
        <h2>📬 <u>STAY AHEAD OF THE GAME</u> 📬</h2>
        <form action="#" method="post" style={{ maxWidth: '550px', margin: '20px auto', background: 'white', padding: '30px', borderRadius: '32px' }}>
          <input type="text" placeholder="Full Name" required style={{ width: '100%', padding: '12px', margin: '8px 0', borderRadius: '40px', border: '1px solid #ccc' }} />
          <input type="email" placeholder="Email Address" required style={{ width: '100%', padding: '12px', margin: '8px 0', borderRadius: '40px' }} />
          <div style={{ margin: '12px 0' }}><input type="radio" name="gender" defaultChecked /> Male <input type="radio" name="gender" /> Female</div>
          <div><label><input type="checkbox" /> Weekly deals</label> <label><input type="checkbox" /> New arrivals</label></div>
          <button type="submit" style={{ background: '#1e3c72', color: 'white', border: 'none', padding: '12px 28px', borderRadius: '40px', marginTop: '16px', cursor: 'pointer' }}>Subscribe & Save 10%</button>
        </form>
      </div>

      <div align="center" style={{ margin: '40px 0 20px' }}>
        <h3>🏅 <u>ATHLETE REVIEWS</u> 🏅</h3>
        <blockquote><i>"The Flex Leggings are a game-changer — no sliding during intense squats!"</i><br />— <b>Lia Jabal</b>, marathon runner</blockquote>
        <blockquote><i>"Aero Pro Tee kept me dry during 10k run under scorching sun."</i><br />— <b>Mazen R.</b>, triathlete</blockquote>
      </div>
    </div>
  );
}