import { ShoppingBag, Menu, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 nav-frosted">
      <div className="container" style={{ paddingTop: '20px', paddingBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Left: Menu & Search */}
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <button data-cursor-active="true" aria-label="Menu" style={{ background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
            <Menu size={24} strokeWidth={1.5} />
          </button>
          <button data-cursor-active="true" aria-label="Search" style={{ background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer' }}>
            <Search size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Center: Brand */}
        <Link to="/" data-cursor-active="true" className="font-display" style={{ fontSize: '24px', letterSpacing: '0.05em', color: 'inherit', textDecoration: 'none' }}>
          GO DRIP
        </Link>

        {/* Right: Links & Cart */}
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/custom-prints" data-cursor-active="true" className="micro-label" style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }}>
            Custom Prints
          </Link>
          <Link to="/collection" data-cursor-active="true" className="micro-label" style={{ color: 'var(--color-text-primary)', textDecoration: 'none' }}>
            All Drops
          </Link>
          <button data-cursor-active="true" aria-label="Cart" style={{ background: 'none', border: 'none', color: 'var(--color-text-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="micro-label" style={{ marginTop: '2px' }}>Cart [0]</span>
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
