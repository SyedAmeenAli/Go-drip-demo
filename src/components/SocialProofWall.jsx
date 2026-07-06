export default function SocialProofWall() {
  const reels = [
    '/hero_3.png',
    '/store_atm.png',
    '/hero_1.png',
    '/hero_4.png',
  ];

  return (
    <section style={{ padding: '120px 0', backgroundColor: 'var(--color-surface)' }}>
      <div className="container">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)' }}>COMMUNITY</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} data-cursor-active="true">
            <span style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>IG: @godrip</span>
          </div>
        </div>

        <div className="grid grid-12">
          {reels.map((img, idx) => (
            <div 
              key={idx} 
              style={{ 
                gridColumn: 'span 3', 
                aspectRatio: '9/16', 
                backgroundColor: '#111', 
                borderRadius: '8px',
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer'
              }}
              data-cursor-active="true"
              className="reel-card"
            >
              <img 
                src={img} 
                alt="Community Post" 
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, transition: 'transform 0.4s var(--ease-primary), opacity 0.4s' }} 
                className="reel-img"
              />
              <style>{`.reel-card:hover .reel-img { transform: scale(1.05); opacity: 1; }`}</style>
              
              <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px', opacity: 0, transition: 'opacity 0.3s' }} className="reel-hover-content">
                <p style={{ color: '#FFF', fontSize: '0.9rem', fontWeight: 500 }}>Shop the fit</p>
              </div>
              <style>{`.reel-card:hover .reel-hover-content { opacity: 1; }`}</style>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
