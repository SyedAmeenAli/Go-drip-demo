import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mediaManifest } from '../data/mediaManifest';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef(null);
  const framesRef = useRef([]);

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    // Timeline for the entire pinned sequence
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=4000', // 4000px of scrolling for the sequence
        scrub: 1,
        pin: true,
        anticipatePin: 1
      }
    });

    // Frame Sequence Animation
    // frame 0 is already visible. We animate frames 1 through 5.
    framesRef.current.forEach((frame, index) => {
      if (index === 0) return; // Skip first frame
      
      const img = frame.querySelector('img');
      
      // Set initial state for incoming frames
      gsap.set(frame, { 
        clipPath: 'inset(100% 0% 0% 0%)', // start clipped from bottom
        zIndex: index 
      });
      gsap.set(img, { scale: 1.2, y: 50 });

      // Reveal animation
      tl.to(frame, {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'none',
        duration: 1
      }, `+=${index === 1 ? 0.5 : 0.2}`) // small gap before first transition
      
      // Parallax inner image
      .to(img, {
        scale: 1,
        y: 0,
        ease: 'none',
        duration: 1
      }, '<');
    });

    // Text animations synced with frames
    tl.to('.hero-text-line', {
      y: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out'
    }, 1);

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
    };
  }, []);

  const frames = [
    mediaManifest.hero.frame01Storefront,
    mediaManifest.hero.frame02FabricTexture,
    mediaManifest.hero.frame03CapAccessory,
    mediaManifest.hero.frame04ModelFit,
    mediaManifest.hero.frame05UrbanFit,
    mediaManifest.hero.frame06ProductRack,
    mediaManifest.hero.frame07DenimStack,
    mediaManifest.hero.frame08FinalCampaign
  ];

  return (
    <section ref={containerRef} style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', backgroundColor: 'var(--color-bg)' }}>
      
      {/* Frames */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        {frames.map((frame, idx) => (
          <div 
            key={idx}
            ref={el => framesRef.current[idx] = el}
            style={{ 
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              zIndex: idx,
              overflow: 'hidden'
            }}
          >
            <img 
              src={frame.src} 
              alt={frame.alt}
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                filter: 'contrast(0.9) brightness(0.8)', // low-contrast bloom feel
                opacity: 0.85
              }}
              loading={idx === 0 ? "eager" : "lazy"}
              fetchPriority={idx === 0 ? "high" : "auto"}
            />
          </div>
        ))}
      </div>

      {/* Global Hero Overlay */}
      <div 
        style={{ 
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
          zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
          pointerEvents: 'none', textAlign: 'center'
        }}
      >
        <div style={{ overflow: 'hidden', marginBottom: '16px' }}>
          <p className="hero-text-line micro-label" style={{ transform: 'translateY(100%)' }}>
            PREMIUM STREETWEAR. HONEST PRICING.
          </p>
        </div>
        
        <div style={{ overflow: 'hidden' }}>
          <h1 className="hero-text-line text-hero font-display" style={{ transform: 'translateY(100%)', textShadow: 'var(--shadow-atmospheric)' }}>
            BUILT FOR THE<br/>REAL ONES.
          </h1>
        </div>

        <div style={{ overflow: 'hidden', marginTop: '24px', maxWidth: '480px' }}>
          <p className="hero-text-line text-muted" style={{ transform: 'translateY(100%)', fontSize: '1.1rem' }}>
            Oversized tees, baggy jeans, jerseys, custom prints, fitted with the energy of the store.
          </p>
        </div>

        <div className="hero-text-line" style={{ transform: 'translateY(100%)', marginTop: '40px', display: 'flex', gap: '16px', pointerEvents: 'auto' }}>
          <button className="btn" data-cursor-active="true" onClick={() => window.location.href = '/collection'}>Shop the Drop</button>
          <button className="btn" data-cursor-active="true" onClick={() => window.open('https://wa.me/1234567890', '_blank')} style={{ backgroundColor: 'transparent', border: '1px solid var(--color-text-primary)', color: 'var(--color-text-primary)' }}>
            Order on WhatsApp
          </button>
        </div>
      </div>

    </section>
  );
}
