import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor({ label = '' }) {
  const cursorRef = useRef(null);
  
  // Initialize state synchronously to ensure ref is available on first mount
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return !window.matchMedia('(pointer: coarse)').matches;
    }
    return true;
  });
  
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isVisible || !cursorRef.current) return;

    // Use x and y instead of left and top for better performance
    const xTo = gsap.quickTo(cursorRef.current, 'x', { duration: 0.15, ease: 'power3' });
    const yTo = gsap.quickTo(cursorRef.current, 'y', { duration: 0.15, ease: 'power3' });

    const moveCursor = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor-active]');
      setIsActive(!!target);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div 
      ref={cursorRef} 
      className={`custom-cursor ${isActive || label ? 'active' : ''}`}
    >
      {label && <span className="custom-cursor-label">{label}</span>}
    </div>
  );
}
