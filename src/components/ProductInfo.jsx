import { useState } from 'react';
import { MessageCircle, Heart, Plus, Minus } from 'lucide-react';

export default function ProductInfo({ product }) {
  const [selectedSize, setSelectedSize] = useState('L');
  const [openAccordion, setOpenAccordion] = useState('details');

  return (
    <div style={{ padding: '0 24px' }}>
      
      {/* Title & Price Header */}
      <div style={{ marginBottom: '40px' }}>
        <span className="micro-label" style={{ backgroundColor: 'var(--color-text-primary)', color: 'var(--color-bg)', padding: '6px 12px', borderRadius: '4px', marginBottom: '16px', display: 'inline-block' }}>
          {product.dropLabel}
        </span>
        <h1 className="font-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', lineHeight: 1, marginBottom: '16px', textTransform: 'uppercase' }}>
          {product.name}
        </h1>
        <p className="font-display" style={{ fontSize: '2rem', color: 'var(--color-text-muted)' }}>
          {product.price}
        </p>
      </div>

      {/* Size Selector */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>Select Size</span>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline' }}>Size Guide</span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {['S', 'M', 'L', 'XL'].map(size => (
            <button 
              key={size}
              data-cursor-active="true"
              onClick={() => setSelectedSize(size)}
              style={{
                flex: 1,
                padding: '16px 0',
                backgroundColor: selectedSize === size ? 'var(--color-text-primary)' : 'transparent',
                color: selectedSize === size ? 'var(--color-bg)' : 'var(--color-text-primary)',
                border: '1px solid var(--color-text-primary)',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Fit Note & Urgency */}
      <div style={{ marginBottom: '48px', padding: '24px', backgroundColor: 'var(--color-surface)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ fontSize: '1.1rem', fontWeight: 500, marginBottom: '12px', color: '#FFF' }}>{product.fitNote}</p>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>
          {product.stockUrgency}
        </p>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
          <span style={{ color: 'var(--color-text-primary)' }}>Estimated Delivery:</span> {product.delivery}
        </p>
      </div>

      {/* CTAs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '64px' }}>
        <button 
          data-cursor-active="true"
          onClick={() => {
            const text = `Hi, I want to order ${product.name} (${product.dropLabel}) in size ${selectedSize}.`;
            window.open(`https://wa.me/1234567890?text=${encodeURIComponent(text)}`, '_blank');
          }}
          className="btn" 
          style={{ width: '100%', padding: '24px', fontSize: '1.2rem', gap: '12px' }}
        >
          <MessageCircle size={24} /> Order on WhatsApp
        </button>
        <button 
          data-cursor-active="true"
          onClick={() => alert(`Added ${product.name} to wishlist!`)}
          style={{ width: '100%', padding: '20px', fontSize: '1rem', background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#FFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}
        >
          <Heart size={20} /> Save to Wishlist
        </button>
      </div>

      {/* Accordions */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        
        {/* Fabric & Wash Details */}
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <button 
            data-cursor-active="true"
            onClick={() => setOpenAccordion(openAccordion === 'details' ? null : 'details')}
            style={{ width: '100%', padding: '24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}
          >
            <span style={{ fontSize: '1.1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fabric & Details</span>
            {openAccordion === 'details' ? <Minus size={20} /> : <Plus size={20} />}
          </button>
          <div style={{ overflow: 'hidden', height: openAccordion === 'details' ? 'auto' : 0, paddingBottom: openAccordion === 'details' ? '24px' : 0, opacity: openAccordion === 'details' ? 1 : 0, transition: 'all 0.3s' }}>
            <ul style={{ paddingLeft: '24px', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '1rem' }}>
              <li>100% Heavyweight Premium Cotton (300 GSM)</li>
              <li>Silicone wash for extreme softness</li>
              <li>Slightly dropped shoulders for relaxed drape</li>
              <li>High-density screen print</li>
              <li>Machine wash cold. Do not iron on print.</li>
            </ul>
          </div>
        </div>

        {/* Styling Suggestions */}
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <button 
            data-cursor-active="true"
            onClick={() => setOpenAccordion(openAccordion === 'styling' ? null : 'styling')}
            style={{ width: '100%', padding: '24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}
          >
            <span style={{ fontSize: '1.1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Styling Suggestions</span>
            {openAccordion === 'styling' ? <Minus size={20} /> : <Plus size={20} />}
          </button>
          <div style={{ overflow: 'hidden', height: openAccordion === 'styling' ? 'auto' : 0, paddingBottom: openAccordion === 'styling' ? '24px' : 0, opacity: openAccordion === 'styling' ? 1 : 0, transition: 'all 0.3s' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
              Pair with our Tactical Cargo Pants or excessively baggy denim. The hem is designed to sit perfectly at the waist, allowing for clean layering over a slightly longer undershirt. Finish with chunky sneakers or classic boots.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
