import { useEffect } from 'react';
import CustomPrintsBuilder from '../components/CustomPrintsBuilder';
import CustomPrintsFAQ from '../components/CustomPrintsFAQ';
import { mediaManifest } from '../data/mediaManifest';

export default function CustomPrints() {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', paddingTop: '80px' }} className="blueprint-bg">
      
      {/* Intro Hero */}
      <div className="container" style={{ paddingTop: '80px', paddingBottom: '40px', textAlign: 'center' }}>
        <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', lineHeight: 1, textTransform: 'uppercase', marginBottom: '24px' }}>
          Custom <br/> Prints
        </h1>
        <p className="font-body text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px' }}>
          Your artwork. Our heavyweight blanks. We provide premium screen printing and DTG services for brands, crews, and creators.
        </p>
        <div style={{ maxWidth: '800px', margin: '0 auto', overflow: 'hidden', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <img src={mediaManifest.customPrints.finalResult.src} alt={mediaManifest.customPrints.finalResult.alt} style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
        </div>
      </div>

      {/* Main Builder */}
      <div className="container">
        <CustomPrintsBuilder />
      </div>

      {/* FAQs */}
      <div className="container">
        <CustomPrintsFAQ />
      </div>

    </div>
  );
}
