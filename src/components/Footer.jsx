import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#08080A', paddingTop: '100px', paddingBottom: '40px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div className="grid grid-12" style={{ marginBottom: '80px', alignItems: 'start' }}>
          
          <div style={{ gridColumn: 'span 4' }}>
            <h2 className="font-display" style={{ fontSize: '3rem', marginBottom: '24px' }}>GO DRIP</h2>
            <p className="text-muted" style={{ maxWidth: '280px', marginBottom: '24px' }}>
              Premium streetwear digital flagship. Built for the real ones.
            </p>
          </div>

          <div style={{ gridColumn: 'span 2' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Shop</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li><a href="#" style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }} data-cursor-active="true">All Products</a></li>
              <li><a href="#" style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }} data-cursor-active="true">Latest Drop</a></li>
              <li><Link to="/custom-prints" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }} data-cursor-active="true">Custom Prints</Link></li>
            </ul>
          </div>

          <div style={{ gridColumn: 'span 3' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Store Details</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li className="text-muted">Jubilee Hills, Hyderabad<br/>Road No. 36</li>
              <li className="text-muted">Mon - Sun : 11AM - 9PM</li>
              <li className="text-muted">Shipping across India</li>
            </ul>
          </div>

          <div style={{ gridColumn: 'span 3' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '24px', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Contact</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li>
                <button data-cursor-active="true" style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', padding: '12px 24px', color: '#FFF', width: '100%', textAlign: 'center', cursor: 'pointer', borderRadius: '4px' }}>
                  WhatsApp Us
                </button>
              </li>
              <li>
                <button data-cursor-active="true" style={{ background: 'none', border: 'none', padding: 0, color: 'var(--color-text-primary)', textDecoration: 'underline', cursor: 'pointer' }}>
                  Instagram @godrip
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '32px' }}>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>&copy; {new Date().getFullYear()} Go Drip. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" className="text-muted" style={{ fontSize: '0.85rem', textDecoration: 'none' }} data-cursor-active="true">Privacy Policy</a>
            <a href="#" className="text-muted" style={{ fontSize: '0.85rem', textDecoration: 'none' }} data-cursor-active="true">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
