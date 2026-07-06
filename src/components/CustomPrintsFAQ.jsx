import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "What is the Minimum Order Quantity (MOQ)?",
    a: "Our standard MOQ for custom prints is 10 units per design. This ensures we can offer the highest quality screen printing or DTG at competitive rates while maintaining our premium standard."
  },
  {
    q: "What is the turnaround time?",
    a: "Standard production takes 7-14 business days after you approve the final digital mock-up and process the advance payment. Shipping time is additional based on your location in India."
  },
  {
    q: "Can I mix sizes and garment colors?",
    a: "Yes, you can mix sizes within your order. However, the print color and artwork size must remain the same across all garments in that batch. If you require different garment colors, please specify in the notes."
  },
  {
    q: "How does the payment process work?",
    a: "Once we confirm your order details and mock-up on WhatsApp, we require a 50% advance payment via UPI or Bank Transfer to commence production. The remaining 50% is due prior to dispatch."
  }
];

export default function CustomPrintsFAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '80px 0' }}>
      <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 3vw, 3rem)', marginBottom: '40px' }}>FREQUENTLY ASKED</h2>
      
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        {faqs.map((faq, idx) => (
          <div key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            <button 
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              style={{ width: '100%', padding: '32px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', color: '#FFF', cursor: 'pointer', textAlign: 'left' }}
              data-cursor-active="true"
            >
              <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{faq.q}</span>
              {openIdx === idx ? <Minus size={24} /> : <Plus size={24} />}
            </button>
            <div style={{ overflow: 'hidden', height: openIdx === idx ? 'auto' : 0, paddingBottom: openIdx === idx ? '32px' : 0, opacity: openIdx === idx ? 1 : 0, transition: 'all 0.3s' }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
