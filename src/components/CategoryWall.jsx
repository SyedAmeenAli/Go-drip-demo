export default function CategoryWall() {
  const categories = [
    { title: 'Oversized Tees', span: 8, height: '600px', img: '/hero_2.png' },
    { title: 'Jeans', span: 4, height: '600px', img: '/hero_3.png' },
    { title: 'Jerseys', span: 4, height: '400px', img: '/hoodie.png' },
    { title: 'Caps & Accessories', span: 4, height: '400px', img: '/hero_4.png' },
    { title: 'Custom Prints', span: 4, height: '400px', img: '/hero_6.png' },
  ];

  return (
    <section style={{ padding: '120px 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '48px' }}>EXPLORE CATEGORIES</h2>
        
        <div className="grid grid-12">
          {categories.map((cat, idx) => (
            <div 
              key={idx}
              className="card"
              data-cursor-active="true"
              style={{ 
                gridColumn: `span ${cat.span}`,
                height: cat.height,
                position: 'relative',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
            >
              <img 
                src={cat.img} 
                alt={cat.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6) contrast(1.1)', transition: 'transform 0.6s var(--ease-primary)' }}
                className="category-img"
              />
              <style>{`.card:hover .category-img { transform: scale(1.05); }`}</style>

              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <h3 className="font-display" style={{ fontSize: '3rem', color: '#FFF', textShadow: '0 10px 30px rgba(0,0,0,0.5)', letterSpacing: '0.02em' }}>
                  {cat.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
