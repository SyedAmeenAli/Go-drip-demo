import { MapPin, Clock } from 'lucide-react';
import { mediaManifest } from '../data/mediaManifest';

export default function StoreAtmosphere() {
  return (
    <section style={{ backgroundColor: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      <div className="grid grid-12" style={{ gap: 0 }}>
        
        {/* Story Side */}
        <div style={{ gridColumn: 'span 6', padding: '120px var(--grid-margin)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: 1, marginBottom: '32px' }}>
            THE CONCRETE<br/>SANCTUARY
          </h2>
          
          <div style={{ width: '60px', height: '2px', backgroundColor: 'var(--color-text-muted)', marginBottom: '32px' }}></div>
          
          <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '24px', maxWidth: '480px' }}>
            Born in the streets of Hyderabad, Go Drip isn't just a brand—it's a culture. We built this space for the real ones who appreciate heavy cotton, perfect drapes, and uncompromising quality.
          </p>
          <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '48px', maxWidth: '480px' }}>
            The flagship store is our physical manifestation of that ethos. Concrete, chrome, and clothing that speaks for itself.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '48px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <MapPin size={24} color="var(--color-text-muted)" />
              <div>
                <p style={{ fontWeight: 600 }}>Jubilee Hills, Hyderabad</p>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Road No. 36, Opp. Metro Station</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Clock size={24} color="var(--color-text-muted)" />
              <div>
                <p style={{ fontWeight: 600 }}>Store Hours</p>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Mon - Sun : 11:00 AM - 9:00 PM</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button data-cursor-active="true" className="btn" onClick={() => window.open('https://maps.google.com/?q=Hyderabad', '_blank')}>Get Directions</button>
          </div>
        </div>

        {/* Video Side */}
        <div style={{ gridColumn: 'span 6', position: 'relative', minHeight: '800px' }}>
          <video 
            src={mediaManifest.store.atmosphereLoop.src} 
            poster={mediaManifest.hero.frame01Storefront.src}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} 
            loop 
            muted 
            playsInline 
            autoPlay
          />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.3)', pointerEvents: 'none' }}></div>
        </div>

      </div>
    </section>
  );
}
