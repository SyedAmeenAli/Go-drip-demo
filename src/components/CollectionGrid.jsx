import CollectionCard from './CollectionCard';
import { mediaManifest } from '../data/mediaManifest';

const mockProducts = [
  { id: 1, name: 'Elevate Football Jersey', price: '₹2,499', img: mediaManifest.products.jerseyElevateFront.src, tag: 'New Drop' },
  { id: 2, name: 'Aurora Football Jersey', price: '₹2,499', img: mediaManifest.products.jerseyAuroraFront.src },
  { id: 3, name: 'Black Street Cap', price: '₹999', img: mediaManifest.products.capBlackFront.src, tag: 'Limited' },
  { id: 4, name: 'Blue Street Cap', price: '₹999', img: mediaManifest.products.capBlueSide.src },
  { id: 5, name: 'Cream Oversized Tee', price: '₹1,299', img: mediaManifest.products.teeCreamFront.src },
  { id: 6, name: 'Grey Baggy Jeans', price: '₹3,499', img: mediaManifest.products.jeansGreyFront.src },
  { id: 7, name: 'Navy Street Shirt', price: '₹1,999', img: mediaManifest.products.shirtNavyFront.src },
  { id: 8, name: 'Black Street Shirt', price: '₹1,999', img: mediaManifest.products.shirtBlackFront.src, tag: 'Sold Out' },
  { id: 9, name: 'Jersey Avalanche', price: '₹2,499', img: mediaManifest.products.jerseyAvalancheDetail.src },
  { id: 10, name: 'Denim Detail', price: '₹3,499', img: mediaManifest.products.jeansDenimDetail.src },
  { id: 11, name: 'Jersey Silva', price: '₹2,499', img: mediaManifest.products.jerseySilvaBack.src },
  { id: 12, name: 'Cap Alpine', price: '₹999', img: mediaManifest.products.capAlpineDetail.src },
];

export default function CollectionGrid() {
  
  const renderGridItems = () => {
    const elements = [];
    let bannerCount = 0;

    mockProducts.forEach((product, index) => {
      // Determine if this is an oversized editorial feature card
      // Let's say every 4th and 5th card are oversized (spanning 2 columns)
      const isOversized = index === 3 || index === 4 || index === 10 || index === 11;
      
      elements.push(
        <div 
          key={`prod-${product.id}`} 
          style={{ gridColumn: isOversized ? 'span 6' : 'span 4' }}
          className="grid-item-mobile-full"
        >
          <CollectionCard product={product} />
        </div>
      );

      // Insert Lifestyle Banner every 6 products
      if ((index + 1) % 6 === 0) {
        bannerCount++;
        elements.push(
          <div 
            key={`banner-${bannerCount}`} 
            style={{ 
              gridColumn: 'span 12', 
              height: '400px', 
              backgroundColor: '#111', 
              borderRadius: '20px',
              overflow: 'hidden',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '24px 0'
            }}
          >
            {bannerCount % 2 === 0 ? (
              <img 
                src={mediaManifest.hero.frame04ModelFit.src} 
                alt="Lifestyle Banner" 
                style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} 
              />
            ) : (
              <video 
                src={mediaManifest.store.atmosphereLoop.src} 
                poster={mediaManifest.hero.frame01Storefront.src}
                style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} 
                loop muted playsInline autoPlay
              />
            )}
            <h3 className="font-display" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2.5rem, 5vw, 4rem)', textAlign: 'center', textShadow: 'var(--shadow-atmospheric)' }}>
              {bannerCount % 2 === 0 ? 'BUILT FOR THE STREETS' : 'THE CONCRETE SANCTUARY'}
            </h3>
          </div>
        );
      }
    });

    return elements;
  };

  return (
    <div className="grid grid-12" style={{ rowGap: '48px', columnGap: '24px' }}>
      {renderGridItems()}

      <style>{`
        @media (max-width: 1024px) {
          .grid-item-mobile-full {
            grid-column: span 6 !important;
          }
        }
        @media (max-width: 768px) {
          .grid-item-mobile-full {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </div>
  );
}
