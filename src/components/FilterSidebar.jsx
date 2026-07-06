import { useState } from 'react';
import { X, SlidersHorizontal } from 'lucide-react';

const filterCategories = [
  { id: 'cat', title: 'Category', options: ['T-Shirts', 'Hoodies', 'Pants', 'Accessories'] },
  { id: 'size', title: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
  { id: 'color', title: 'Colour', options: ['Black', 'Graphite', 'Bone', 'Olive'] },
  { id: 'fit', title: 'Fit', options: ['Oversized', 'Boxy', 'Relaxed'] },
  { id: 'price', title: 'Price', options: ['Under ₹2000', '₹2000 - ₹5000', 'Over ₹5000'] },
];

export default function FilterSidebar({ isMobileOpen, setIsMobileOpen }) {
  const [activeFilters, setActiveFilters] = useState({
    cat: [], size: [], color: [], fit: [], price: []
  });

  const toggleFilter = (categoryId, option) => {
    setActiveFilters(prev => {
      const current = prev[categoryId];
      if (current.includes(option)) {
        return { ...prev, [categoryId]: current.filter(item => item !== option) };
      } else {
        return { ...prev, [categoryId]: [...current, option] };
      }
    });
  };

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {filterCategories.map(category => (
        <div key={category.id}>
          <h4 className="font-body" style={{ textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.05em', marginBottom: '16px', color: 'var(--color-text-muted)' }}>
            {category.title}
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {category.options.map(option => (
              <label key={option} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} data-cursor-active="true">
                <div style={{ 
                  width: '18px', height: '18px', borderRadius: '4px', 
                  border: '1px solid ' + (activeFilters[category.id].includes(option) ? '#FFF' : 'rgba(255,255,255,0.2)'),
                  backgroundColor: activeFilters[category.id].includes(option) ? '#FFF' : 'transparent',
                  transition: 'all 0.2s'
                }}></div>
                <span style={{ fontSize: '1rem', color: activeFilters[category.id].includes(option) ? '#FFF' : 'var(--color-text-muted)' }}>
                  {option}
                </span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Rail */}
      <div className="filter-desktop" style={{ width: '280px', flexShrink: 0, position: 'sticky', top: '100px', height: 'calc(100vh - 120px)', overflowY: 'auto', paddingRight: '24px' }}>
        <SidebarContent />
      </div>

      {/* Mobile Bottom Sheet Backdrop */}
      <div 
        className="filter-mobile-backdrop"
        onClick={() => setIsMobileOpen(false)}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          zIndex: 99,
          opacity: isMobileOpen ? 1 : 0,
          pointerEvents: isMobileOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s'
        }}
      ></div>

      {/* Mobile Bottom Sheet */}
      <div 
        className="filter-mobile-sheet"
        style={{
          position: 'fixed', bottom: 0, left: 0, width: '100%', height: '85vh',
          backgroundColor: 'var(--color-surface)',
          borderTopLeftRadius: '24px', borderTopRightRadius: '24px',
          zIndex: 100,
          transform: isMobileOpen ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 0.4s var(--ease-primary)',
          padding: '24px',
          overflowY: 'auto'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h3 className="font-display" style={{ fontSize: '1.5rem' }}>Filters</h3>
          <button onClick={() => setIsMobileOpen(false)} style={{ background: 'none', border: 'none', color: '#FFF' }}>
            <X size={24} />
          </button>
        </div>
        <SidebarContent />
        
        <div style={{ position: 'sticky', bottom: '-24px', marginTop: '48px', paddingBottom: '24px', backgroundColor: 'var(--color-surface)' }}>
          <button className="btn" style={{ width: '100%', borderRadius: '12px' }} onClick={() => setIsMobileOpen(false)}>
            Show Results
          </button>
        </div>
      </div>

      <style>{`
        .filter-mobile-sheet, .filter-mobile-backdrop { display: none; }
        @media (max-width: 1024px) {
          .filter-desktop { display: none; }
          .filter-mobile-sheet, .filter-mobile-backdrop { display: block; }
        }
      `}</style>
    </>
  );
}
