import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CollectionCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      to={`/product/${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        backgroundColor: 'var(--color-surface)',
        transition: 'transform var(--duration-hover) var(--ease-primary), box-shadow var(--duration-hover) var(--ease-primary)',
        transform: isHovered ? 'translateY(-8px)' : 'none',
        boxShadow: isHovered ? 'var(--shadow-atmospheric)' : 'none',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        textDecoration: 'none'
      }}
      data-cursor-active="true"
    >
      <div 
        style={{
          aspectRatio: '4/5',
          backgroundColor: '#0F0F12',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(circle at top, rgba(255,255,255,0.05) 0%, transparent 60%)',
          zIndex: 1,
          pointerEvents: 'none'
        }}></div>

        {product.tag && (
          <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 3 }}>
            <span style={{ 
              backgroundColor: product.tag === 'Sold Out' ? 'var(--color-accent-sale)' : '#FFF', 
              color: product.tag === 'Sold Out' ? '#FFF' : '#000',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {product.tag}
            </span>
          </div>
        )}

        <img 
          src={product.img} 
          alt={product.name} 
          style={{
            width: '80%', height: '80%', objectFit: 'contain',
            transition: 'transform var(--duration-hover) var(--ease-primary)',
            transform: isHovered ? 'scale(1.04)' : 'scale(1)',
            zIndex: 2
          }}
        />

        <div 
          style={{
            position: 'absolute', bottom: '16px', left: '16px', right: '16px',
            backgroundColor: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(8px)',
            borderRadius: '12px',
            padding: '12px',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 4,
            transition: 'transform 0.3s var(--ease-primary), opacity 0.3s',
            transform: isHovered ? 'translateY(0)' : 'translateY(20px)',
            opacity: isHovered ? 1 : 0,
            pointerEvents: isHovered ? 'auto' : 'none'
          }}
          className="quick-add-mobile"
        >
          <span style={{ color: '#000', fontWeight: 600, fontSize: '0.85rem' }}>Add:</span>
          {['S', 'M', 'L', 'XL'].map(size => (
            <button key={size} style={{ background: 'none', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', padding: '0 8px' }} onClick={(e) => e.preventDefault()}>
              {size}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <h3 className="font-body" style={{ fontSize: '1.1rem', fontWeight: 500, letterSpacing: '-0.01em', color: 'var(--color-text-primary)' }}>
          {product.name}
        </h3>
        <p className="font-display" style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
          {product.price}
        </p>
      </div>
    </Link>
  );
}
