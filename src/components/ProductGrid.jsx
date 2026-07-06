import { Play } from 'lucide-react';

const products = [
  { id: 1, name: 'Heavyweight Hoodie', price: '₹4,999', img: '/hoodie.png', badge: 'Trending' },
  { id: 2, name: 'Tactical Cargo Pants', price: '₹5,499', img: '/pants.png', badge: 'New Texture' },
  { id: 3, name: 'Oversized Zip-Up', price: '₹5,299', img: '/hoodie.png', badge: 'Best Seller' },
  { id: 4, name: 'Utility Vest', price: '₹3,999', img: '/pants.png', badge: 'Limited' },
];

export default function ProductGrid() {
  return (
    <section style={{ padding: '120px 0', backgroundColor: 'var(--color-surface)', position: 'relative' }}>
      <div className="container">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '64px' }}>
          <div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>TRENDING IN REELS</h2>
            <p className="text-muted" style={{ marginTop: '8px' }}>As seen on the streets.</p>
          </div>
          <button data-cursor-active="true" className="btn" style={{ padding: '12px 24px', fontSize: '0.9rem', backgroundColor: 'transparent', border: '1px solid var(--color-text-primary)', color: 'var(--color-text-primary)' }}>
            Follow @godrip
          </button>
        </div>

        <div className="grid grid-12">
          {products.map(product => (
            <div 
              key={product.id} 
              className="product-card card surface" 
              style={{ gridColumn: 'span 3', borderRadius: '8px', cursor: 'pointer', overflow: 'hidden', padding: 0 }}
              data-cursor-active="true"
            >
              <div 
                style={{ 
                  backgroundColor: '#111', 
                  aspectRatio: '9/16', // reel aspect ratio
                  position: 'relative'
                }}
              >
                {product.badge && (
                  <span 
                    className="micro-label" 
                    style={{ 
                      position: 'absolute', top: '16px', left: '16px', 
                      backgroundColor: product.badge === 'Limited' ? 'var(--color-accent-sale)' : 'var(--color-text-primary)', 
                      color: product.badge === 'Limited' ? '#FFF' : 'var(--color-bg)',
                      padding: '4px 8px', borderRadius: '4px', zIndex: 2
                    }}
                  >
                    {product.badge}
                  </span>
                )}
                
                <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 2, background: 'rgba(0,0,0,0.5)', padding: '6px', borderRadius: '50%' }}>
                  <Play size={16} fill="white" color="white" />
                </div>

                <img 
                  src={product.img} 
                  alt={product.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} 
                />

                <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '24px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                  <h3 className="font-body" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#FFF' }}>
                    {product.name}
                  </h3>
                  <span style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.8)' }}>
                    {product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
