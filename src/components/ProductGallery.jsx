import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ZoomIn, X } from 'lucide-react';

export default function ProductGallery({ images }) {
  const heroRef = useRef(null);
  const containerRef = useRef(null);
  const [zoomedImg, setZoomedImg] = useState(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice || !heroRef.current || !containerRef.current) return;

    const hero = heroRef.current;
    const container = containerRef.current;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      // Calculate cursor position relative to the center of the container (-1 to 1)
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      // Subtle tilt: rotateX affects vertical tilt, rotateY affects horizontal tilt
      gsap.to(hero, {
        rotationY: x * 10,
        rotationX: -y * 10,
        transformPerspective: 1000,
        ease: 'power2.out',
        duration: 0.6
      });
    };

    const handleMouseLeave = () => {
      gsap.to(hero, {
        rotationY: 0,
        rotationX: 0,
        ease: 'power3.out',
        duration: 1
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        
        {/* Hero Image with 3D Tilt */}
        <div 
          ref={containerRef}
          style={{ 
            aspectRatio: '4/5', 
            backgroundColor: '#0F0F12', 
            position: 'relative', 
            cursor: 'pointer',
            overflow: 'hidden'
          }}
          onClick={() => setZoomedImg(images[0])}
          data-cursor-active="true"
        >
          <div ref={heroRef} style={{ width: '100%', height: '100%', transformStyle: 'preserve-3d' }}>
            <img 
              src={images[0]} 
              alt="Product Hero" 
              style={{ width: '100%', height: '100%', objectFit: 'contain', pointerEvents: 'none' }} 
            />
          </div>
          <div style={{ position: 'absolute', bottom: '24px', right: '24px', color: '#FFF', backgroundColor: 'rgba(0,0,0,0.5)', padding: '12px', borderRadius: '50%', backdropFilter: 'blur(8px)' }}>
            <ZoomIn size={24} strokeWidth={1.5} />
          </div>
        </div>

        {/* Masonry / Grid Flow for subsequent images */}
        <div className="grid grid-12" style={{ gap: '8px' }}>
          {images.slice(1).map((img, idx) => {
            const isWide = idx === 0 || idx === 3; // Make some images span full width
            return (
              <div 
                key={idx} 
                style={{ 
                  gridColumn: isWide ? 'span 12' : 'span 6',
                  aspectRatio: isWide ? '16/9' : '4/5',
                  backgroundColor: '#0F0F12',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onClick={() => setZoomedImg(img)}
                data-cursor-active="true"
                className="gallery-item"
              >
                <img 
                  src={img} 
                  alt={`Detail ${idx + 1}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s var(--ease-primary)' }} 
                  className="gallery-img"
                />
                <style>{`.gallery-item:hover .gallery-img { transform: scale(1.03); }`}</style>
              </div>
            );
          })}
        </div>

      </div>

      {/* Zoom Lightbox */}
      {zoomedImg && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(10, 10, 12, 0.95)',
            zIndex: 99999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out'
          }}
          onClick={() => setZoomedImg(null)}
        >
          <button style={{ position: 'absolute', top: '32px', right: '32px', background: 'none', border: 'none', color: '#FFF', cursor: 'pointer', zIndex: 2 }}>
            <X size={32} />
          </button>
          <img 
            src={zoomedImg} 
            alt="Zoomed Detail" 
            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }} 
          />
        </div>
      )}
    </>
  );
}
