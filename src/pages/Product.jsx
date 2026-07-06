import { useEffect } from 'react';
import { mediaManifest } from '../data/mediaManifest';
import ProductGallery from '../components/ProductGallery';
import ProductInfo from '../components/ProductInfo';
import LatestDropRail from '../components/LatestDropRail';

export default function Product() {
  
  const mockProduct = {
    id: 1,
    name: 'Cream Oversized Tee',
    price: '₹1,299',
    dropLabel: 'Archive Drop 001',
    fitNote: 'Heavy feel. Clean fall. Built for repeat wear.',
    stockUrgency: 'Limited stock in this drop.',
    delivery: '3-5 Business Days',
    images: [
      mediaManifest.products.teeCreamFront.src,
      mediaManifest.products.teeCreamBack.src,
      mediaManifest.products.teeCreamAlt.src,
      mediaManifest.products.teeFabricSeamDetail.src
    ]
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh', paddingTop: '100px' }}>
      
      {/* 60/40 Split Layout */}
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
        <div className="pdp-layout">
          
          {/* Left Column: Media Gallery */}
          <div className="pdp-gallery">
            <ProductGallery images={mockProduct.images} />
          </div>
          
          {/* Right Column: Sticky Product Info */}
          <div className="pdp-info">
            <div style={{ position: 'sticky', top: '120px' }}>
              <ProductInfo product={mockProduct} />
            </div>
          </div>
          
        </div>
      </div>

      {/* Related Products Section */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '40px' }}>
        <LatestDropRail />
      </div>

      <style>{`
        .pdp-layout {
          display: grid;
          grid-template-columns: 60% 40%;
          gap: 24px;
          align-items: flex-start;
        }

        @media (max-width: 1024px) {
          .pdp-layout {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .pdp-info > div {
            position: relative;
            top: 0;
          }
        }
      `}</style>
    </div>
  );
}
