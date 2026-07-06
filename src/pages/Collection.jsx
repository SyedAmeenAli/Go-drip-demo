import { useState, useEffect, useRef } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { mediaManifest } from '../data/mediaManifest';
import gsap from 'gsap';

import FilterSidebar from '../components/FilterSidebar';
import CollectionGrid from '../components/CollectionGrid';

export default function Collection() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    // Fade + mask-in on initial load
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion || !pageRef.current) return;

    gsap.fromTo(pageRef.current, 
      { opacity: 0, y: 40, clipPath: 'inset(10% 0 0 0)' },
      { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power3.out' }
    );
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', paddingTop: '100px' }} ref={pageRef}>
      
      {/* Reel-inspired header strip */}
      <div style={{ padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: '#0A0A0C', overflowX: 'auto', whiteSpace: 'nowrap' }} className="hide-scrollbar">
        <div className="container" style={{ display: 'flex', gap: '16px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', alignSelf: 'center', marginRight: '16px' }}>
            Featured in Reels:
          </span>
          {[
            { name: 'Oversized Tee', img: mediaManifest.products.teeCreamFront.src },
            { name: 'Baggy Jeans', img: mediaManifest.products.jeansGreyFront.src },
            { name: 'Football Jersey', img: mediaManifest.products.jerseyElevateFront.src }
          ].map((item, idx) => (
            <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: 'var(--color-surface)', borderRadius: '20px', cursor: 'pointer' }} data-cursor-active="true">
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#222', overflow: 'hidden' }}>
                <img src={item.img} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="container" style={{ paddingTop: '64px', paddingBottom: '120px' }}>
        
        {/* Page Header */}
        <div style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1, marginBottom: '16px' }}>ALL DROPS</h1>
            <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '500px' }}>
              The complete Go Drip archive. Premium heavyweight fabrics, tactical functionality, and uncompromising street aesthetic.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <button 
              className="btn filter-mobile-trigger" 
              onClick={() => setIsMobileFilterOpen(true)}
              style={{ backgroundColor: 'transparent', border: '1px solid var(--color-text-primary)', color: 'var(--color-text-primary)', display: 'none' }}
            >
              <SlidersHorizontal size={18} style={{ marginRight: '8px' }} />
              Filters
            </button>
            <select style={{ backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#FFF', padding: '0 24px', borderRadius: '0', fontSize: '0.9rem', outline: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
              <option value="newest">Sort: Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Layout Grid (Sidebar + Content) */}
        <div style={{ display: 'flex', gap: '48px', alignItems: 'flex-start' }}>
          <FilterSidebar isMobileOpen={isMobileFilterOpen} setIsMobileOpen={setIsMobileFilterOpen} />
          
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Filter Summary Chips could go here, omitting for brevity or handling in FilterSidebar state */}
            <CollectionGrid />
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .filter-mobile-trigger { display: inline-flex !important; }
        }
      `}</style>
    </div>
  );
}
