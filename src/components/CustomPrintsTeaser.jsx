import { UploadCloud, Shirt, Crosshair, CheckCircle, CreditCard } from 'lucide-react';

const steps = [
  { icon: UploadCloud, title: '1. Upload Design', desc: 'High-res vector or PNG' },
  { icon: Shirt, title: '2. Select Garment', desc: 'Heavyweight tee or hoodie' },
  { icon: Crosshair, title: '3. Placement', desc: 'Front, back, or sleeve' },
  { icon: CheckCircle, title: '4. Mockup Approval', desc: 'We send a digital proof' },
  { icon: CreditCard, title: '5. Advance Payment', desc: 'Secure checkout' },
];

export default function CustomPrintsTeaser() {
  return (
    <section style={{ padding: '120px 0', backgroundColor: '#111318', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '800px', margin: '0 auto 80px' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '16px' }}>MAKE IT YOURS</h2>
          <p className="text-muted" style={{ fontSize: '1.1rem' }}>
            We offer premium custom screen printing and DTG on our signature heavyweight blanks. 
            No cheap merchandise, only flagship quality. Your design, our canvas.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px', marginBottom: '80px' }}>
          {steps.map((step, idx) => (
            <div key={idx} style={{ flex: '1 1 150px', textAlign: 'center' }}>
              <div 
                style={{ 
                  width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <step.icon size={32} color="var(--color-text-primary)" strokeWidth={1.5} />
              </div>
              <h4 className="font-body" style={{ fontWeight: 600, marginBottom: '8px' }}>{step.title}</h4>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>{step.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <button data-cursor-active="true" onClick={() => window.location.href = '/custom-prints'} className="btn" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
            Start Building
          </button>
        </div>

      </div>
    </section>
  );
}
