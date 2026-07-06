import { useState } from 'react';
import { UploadCloud, CheckCircle2, ChevronDown, MoveRight } from 'lucide-react';
import { mediaManifest } from '../data/mediaManifest';

export default function CustomPrintsBuilder() {
  const [activeStep, setActiveStep] = useState(1);
  const [artwork, setArtwork] = useState(null);
  const [garment, setGarment] = useState('');
  const [placement, setPlacement] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');

  const garments = [
    { id: 'tee', name: 'Heavyweight Tee', price: '₹1,299 Base', img: mediaManifest.customPrints.garmentOptions.src },
    { id: 'hoodie', name: 'Heavyweight Hoodie', price: '₹2,499 Base', img: mediaManifest.customPrints.garmentOptions.src }
  ];

  const placements = [
    { id: 'front-left', name: 'Left Chest', img: mediaManifest.customPrints.processStudio.src },
    { id: 'front-full', name: 'Full Front', img: mediaManifest.customPrints.processStudio.src },
    { id: 'back-full', name: 'Full Back', img: mediaManifest.customPrints.processStudio.src },
    { id: 'multiple', name: 'Multiple', img: mediaManifest.customPrints.processStudio.src }
  ];

  const handleArtworkUpload = (e) => {
    // Mock local preview
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setArtwork(url);
      setTimeout(() => setActiveStep(2), 500);
    }
  };

  const handleWhatsAppCheckout = () => {
    const text = `Custom Print Order Request:\n\nGarment: ${garment}\nPlacement: ${placement}\nQuantity: ${quantity}\nNotes: ${notes}\n\nI will attach my artwork image to this chat now.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/1234567890?text=${encoded}`, '_blank');
  };

  const StepHeader = ({ stepNum, title, value }) => (
    <div 
      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', padding: '24px 0' }}
      onClick={() => setActiveStep(stepNum)}
    >
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: `1px solid ${activeStep === stepNum ? '#FFF' : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: activeStep === stepNum ? '#FFF' : 'var(--color-text-muted)', transition: 'all 0.3s' }}>
          {value ? <CheckCircle2 size={16} color="var(--color-accent-success)" /> : stepNum}
        </div>
        <h3 className="font-display" style={{ fontSize: '1.5rem', color: activeStep === stepNum ? '#FFF' : 'var(--color-text-muted)' }}>
          {title}
        </h3>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {value && activeStep !== stepNum && <span className="text-muted" style={{ fontSize: '1rem' }}>{value}</span>}
        <ChevronDown size={20} style={{ transform: activeStep === stepNum ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s', color: 'var(--color-text-muted)' }} />
      </div>
    </div>
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 0' }}>
      
      {/* Step 1: Upload Artwork */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <StepHeader stepNum={1} title="Upload Artwork" value={artwork ? 'Image Selected' : ''} />
        
        <div style={{ overflow: 'hidden', height: activeStep === 1 ? 'auto' : 0, opacity: activeStep === 1 ? 1 : 0, paddingBottom: activeStep === 1 ? '32px' : 0, transition: 'all 0.4s var(--ease-primary)' }}>
          <div style={{ padding: '40px', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '12px', textAlign: 'center', backgroundColor: 'var(--color-surface)' }}>
            {artwork ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <img src={artwork} alt="Artwork Preview" style={{ maxWidth: '120px', maxHeight: '120px', borderRadius: '8px' }} />
                <button onClick={() => {setArtwork(null); document.getElementById('file-upload').value = ''}} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: '#FFF', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>Remove</button>
              </div>
            ) : (
              <>
                <UploadCloud size={48} color="var(--color-text-muted)" style={{ margin: '0 auto 16px' }} strokeWidth={1} />
                <h4 style={{ marginBottom: '8px', fontSize: '1.1rem' }}>Drag & Drop or Click</h4>
                <p className="text-muted" style={{ marginBottom: '24px', fontSize: '0.9rem' }}>High-res PNG, SVG, or AI files preferred.</p>
                <input type="file" id="file-upload" style={{ display: 'none' }} accept="image/*" onChange={handleArtworkUpload} />
                <label htmlFor="file-upload" className="btn" style={{ padding: '12px 24px', fontSize: '0.9rem' }} data-cursor-active="true">Select File</label>
              </>
            )}
          </div>
          <p style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
            Note: This is just a preview. You'll send the actual file on WhatsApp later.
          </p>
        </div>
      </div>

      {/* Step 2: Garment */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <StepHeader stepNum={2} title="Select Garment" value={garment} />
        
        <div style={{ overflow: 'hidden', height: activeStep === 2 ? 'auto' : 0, opacity: activeStep === 2 ? 1 : 0, paddingBottom: activeStep === 2 ? '32px' : 0, transition: 'all 0.4s var(--ease-primary)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {garments.map(g => (
              <div 
                key={g.id}
                onClick={() => { setGarment(g.name); setTimeout(() => setActiveStep(3), 300); }}
                style={{
                  padding: '24px', borderRadius: '12px', border: `1px solid ${garment === g.name ? '#FFF' : 'rgba(255,255,255,0.1)'}`,
                  backgroundColor: garment === g.name ? 'rgba(255,255,255,0.05)' : 'var(--color-surface)',
                  cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center'
                }}
                data-cursor-active="true"
              >
                <div style={{ width: '60px', height: '60px', backgroundColor: '#111', margin: '0 auto 16px', borderRadius: '8px', overflow: 'hidden' }}>
                  <img src={g.img} alt={g.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <h4 style={{ fontWeight: 600, marginBottom: '4px' }}>{g.name}</h4>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{g.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 3: Placement */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <StepHeader stepNum={3} title="Placement" value={placement} />
        
        <div style={{ overflow: 'hidden', height: activeStep === 3 ? 'auto' : 0, opacity: activeStep === 3 ? 1 : 0, paddingBottom: activeStep === 3 ? '32px' : 0, transition: 'all 0.4s var(--ease-primary)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            {placements.map(p => (
              <div 
                key={p.id}
                onClick={() => { setPlacement(p.name); setTimeout(() => setActiveStep(4), 300); }}
                style={{
                  borderRadius: '12px', border: `1px solid ${placement === p.name ? '#FFF' : 'rgba(255,255,255,0.1)'}`,
                  overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s'
                }}
                data-cursor-active="true"
              >
                <div style={{ aspectRatio: '1/1', backgroundColor: '#111', position: 'relative' }}>
                  <img src={p.img} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                </div>
                <div style={{ padding: '16px', textAlign: 'center', backgroundColor: placement === p.name ? 'rgba(255,255,255,0.05)' : 'var(--color-surface)' }}>
                  <h4 style={{ fontWeight: 500, fontSize: '0.9rem' }}>{p.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 4: Details & Summary */}
      <div>
        <StepHeader stepNum={4} title="Order Details" value="" />
        
        <div style={{ overflow: 'hidden', height: activeStep === 4 ? 'auto' : 0, opacity: activeStep === 4 ? 1 : 0, paddingBottom: activeStep === 4 ? '32px' : 0, transition: 'all 0.4s var(--ease-primary)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', backgroundColor: 'var(--color-surface)', padding: '32px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Quantity (MOQ: 10 units)</label>
              <input 
                type="number" 
                min="10" 
                value={quantity} 
                onChange={(e) => setQuantity(e.target.value)} 
                placeholder="e.g. 25"
                style={{ width: '100%', padding: '16px', backgroundColor: 'var(--color-bg)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', borderRadius: '8px', outline: 'none' }} 
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Additional Notes (Sizing breakdown, print colors, etc.)</label>
              <textarea 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)} 
                rows="4"
                placeholder="e.g. 5 Medium, 10 Large, 10 XL. Puff print on the back."
                style={{ width: '100%', padding: '16px', backgroundColor: 'var(--color-bg)', border: '1px solid rgba(255,255,255,0.1)', color: '#FFF', borderRadius: '8px', outline: 'none', resize: 'vertical' }} 
              ></textarea>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '16px' }}>
              <div style={{ padding: '24px', backgroundColor: '#0A0A0C', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <h4 style={{ fontWeight: 600, marginBottom: '16px', fontSize: '1.1rem' }}>Next Steps:</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                  <li style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#FFF' }}>1.</span> We will review your request via WhatsApp.</li>
                  <li style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#FFF' }}>2.</span> You'll receive a digital mock-up and final quote.</li>
                  <li style={{ display: 'flex', gap: '12px' }}><span style={{ color: '#FFF' }}>3.</span> 50% advance payment required to begin production.</li>
                </ul>
              </div>
              <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                <img src={mediaManifest.customPrints.mockupReview.src} alt={mediaManifest.customPrints.mockupReview.alt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>

            <button 
              className="btn" 
              onClick={handleWhatsAppCheckout}
              disabled={!garment || !placement || !quantity}
              style={{ width: '100%', padding: '24px', fontSize: '1.2rem', marginTop: '16px', opacity: (!garment || !placement || !quantity) ? 0.5 : 1 }}
              data-cursor-active="true"
            >
              Generate Order <MoveRight size={20} style={{ marginLeft: '12px' }} />
            </button>
            {(!garment || !placement || !quantity) && <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Please complete all previous steps.</p>}
          </div>
        </div>
      </div>

    </div>
  );
}
