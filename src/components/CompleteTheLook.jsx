import { mediaManifest } from '../data/mediaManifest';

export default function CompleteTheLook() {
  return (
    <section style={{ padding: '120px 0', backgroundColor: 'var(--color-surface)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div className="grid grid-12" style={{ alignItems: 'center' }}>
          
          {/* Main Look Image */}
          <div style={{ gridColumn: 'span 6', position: 'relative' }}>
            <div style={{ aspectRatio: '4/5', backgroundColor: '#111', borderRadius: '8px', overflow: 'hidden' }}>
              <img src={mediaManifest.campaign.modelFullBody.src} alt="Complete the look" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Products in the look */}
          <div style={{ gridColumn: 'span 5', gridColumnStart: '8' }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '16px' }}>SHOP THE FIT</h2>
            <p className="text-muted" style={{ marginBottom: '48px', fontSize: '1.1rem' }}>Get the exact look. Curated pieces meant to be worn together.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Product Item */}
              <div data-cursor-active="true" style={{ display: 'flex', gap: '24px', alignItems: 'center', padding: '16px', backgroundColor: 'var(--color-bg)', borderRadius: '8px', cursor: 'pointer' }}>
                <div style={{ width: '80px', height: '100px', backgroundColor: '#222', borderRadius: '4px' }}>
                  <img src={mediaManifest.products.shirtBlackFront.src} alt="Black Street Shirt" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 className="font-body" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Black Street Shirt</h4>
                  <p className="text-muted">₹1,999</p>
                </div>
                <button className="btn" style={{ padding: '12px 24px', fontSize: '0.8rem' }}>Add</button>
              </div>

              {/* Product Item */}
              <div data-cursor-active="true" style={{ display: 'flex', gap: '24px', alignItems: 'center', padding: '16px', backgroundColor: 'var(--color-bg)', borderRadius: '8px', cursor: 'pointer' }}>
                <div style={{ width: '80px', height: '100px', backgroundColor: '#222', borderRadius: '4px' }}>
                  <img src={mediaManifest.products.jeansGreyFront.src} alt="Grey Baggy Jeans" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 className="font-body" style={{ fontSize: '1.1rem', fontWeight: 600 }}>Grey Baggy Jeans</h4>
                  <p className="text-muted">₹3,499</p>
                </div>
                <button className="btn" style={{ padding: '12px 24px', fontSize: '0.8rem' }}>Add</button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
