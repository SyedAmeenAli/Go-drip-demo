import { useRef, useEffect, useState } from 'react';
import { mediaManifest } from '../data/mediaManifest';

const drops = [
  { id: 1, name: 'Elevate Football Jersey', price: '₹2,499', img1: mediaManifest.products.jerseyElevateFront.src, img2: mediaManifest.products.jerseySilvaBack.src, tag: 'Seen in Reel' },
  { id: 2, name: 'Cream Oversized Tee', price: '₹1,299', img1: mediaManifest.products.teeCreamFront.src, img2: mediaManifest.products.teeCreamBack.src },
  { id: 3, name: 'Grey Baggy Jeans', price: '₹3,499', img1: mediaManifest.products.jeansGreyFront.src, img2: mediaManifest.products.jeansDenimDetail.src, tag: 'Limited' },
  { id: 4, name: 'Black Street Cap', price: '₹999', img1: mediaManifest.products.capBlackFront.src, img2: mediaManifest.products.capAlpineDetail.src },
];

export default function LatestDropRail() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section style={{ padding: '120px 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container" style={{ marginBottom: '48px' }}>
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>LATEST DROPS</h2>
      </div>

      <div 
        style={{ 
          display: 'flex', 
          overflowX: 'auto', 
          scrollSnapType: 'x mandatory', 
          gap: '24px', 
          padding: '0 var(--grid-margin) 40px var(--grid-margin)',
          scrollbarWidth: 'none', // hide scrollbar Firefox
        }}
        className="hide-scrollbar"
      >
        <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
        
        {drops.map((item) => (
          <div 
            key={item.id}
            onMouseEnter={() => setHoveredCard(item.id)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => window.location.href = `/product/${item.id}`}
            style={{ 
              flex: '0 0 auto', 
              width: 'clamp(300px, 40vw, 450px)', 
              scrollSnapAlign: 'start',
              cursor: 'pointer',
              position: 'relative'
            }}
            data-cursor-active="true"
          >
            <div style={{ position: 'relative', aspectRatio: '3/4', backgroundColor: '#111', overflow: 'hidden' }}>
              {item.tag && (
                <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 10 }}>
                  <span className="micro-label" style={{ backgroundColor: 'var(--color-text-primary)', color: 'var(--color-bg)', padding: '4px 8px' }}>
                    {item.tag}
                  </span>
                </div>
              )}
              
              {/* Image 1 */}
              <img 
                src={item.img1} 
                alt={item.name} 
                style={{ 
                  width: '100%', height: '100%', objectFit: 'cover', 
                  transition: 'opacity 0.4s var(--ease-primary)',
                  opacity: hoveredCard === item.id ? 0 : 1
                }} 
              />
              
              {/* Image 2 (Hover) */}
              <img 
                src={item.img2} 
                alt={`${item.name} Alt`} 
                style={{ 
                  position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'opacity 0.4s var(--ease-primary), transform 0.4s var(--ease-primary)',
                  opacity: hoveredCard === item.id ? 1 : 0,
                  transform: hoveredCard === item.id ? 'scale(1.05)' : 'scale(1)'
                }} 
              />

              {/* Hover Quick Action */}
              <div 
                style={{
                  position: 'absolute', bottom: '16px', left: '16px', right: '16px',
                  display: 'flex', gap: '8px',
                  opacity: hoveredCard === item.id ? 1 : 0,
                  transform: hoveredCard === item.id ? 'translateY(0)' : 'translateY(10px)',
                  transition: 'all 0.3s var(--ease-primary)'
                }}
              >
                <button className="btn" style={{ flex: 1, padding: '12px', fontSize: '0.8rem', backgroundColor: 'rgba(255,255,255,0.9)' }}>
                  Quick Add
                </button>
              </div>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 className="font-body" style={{ fontSize: '1.2rem', fontWeight: 500 }}>{item.name}</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem', marginTop: '4px' }}>S, M, L, XL</p>
              </div>
              <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
