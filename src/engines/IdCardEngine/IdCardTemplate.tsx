import React from 'react';

export interface IdCardData {
  companyName: string;
  fullName: string;
  role: string;
  idNumber: string;
  clearanceLevel: string;
  issueDate: string;
  expiryDate: string;
  themeColor: string;
}

export function IdCardTemplate({ data }: { data: IdCardData }) {
  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Print Button Directive */}
      <button 
        onClick={() => window.print()} 
        style={{ marginBottom: '20px', padding: '10px 20px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        🖨️ Send to CR-80 Card Printer
      </button>

      {/* CR-80 Standard Dimensions Target Canvas Frame */}
      <div 
        id="cr80-canvas"
        style={{
          width: '1012px',
          height: '638px',
          backgroundColor: '#ffffff',
          borderRadius: '38px', // Scaled ratio for physical rounded corners
          border: '1px solid #cbd5e1',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          fontFamily: 'Arial, sans-serif',
          boxSizing: 'border-box'
        }}
      >
        {/* Left Accent Header Band */}
        <div style={{ width: '45px', height: '100%', backgroundColor: data.themeColor || '#059669' }} />

        {/* Main Badge Layout Grid Area */}
        <div style={{ flex: 1, padding: '40px', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          
          {/* Header Metadata Block */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {data.companyName}
              </div>
              <div style={{ fontSize: '14px', color: '#64748b', fontWeight: 600, marginTop: '4px', textTransform: 'uppercase' }}>
                Secure Access Registry
              </div>
            </div>
            {/* Clearance Security Level Micro-Badge */}
            <div style={{ backgroundColor: '#f1f5f9', border: `2px solid ${data.themeColor}`, padding: '6px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 'bold', color: '#0f172a' }}>
              LEVEL: {data.clearanceLevel}
            </div>
          </div>

          {/* Central Holder Profile Details block */}
          <div style={{ display: 'flex', gap: '40px', alignItems: 'center', margin: '40px 0' }}>
            {/* Standard Profile Avatar Framing Box */}
            <div style={{ width: '180px', height: '220px', backgroundColor: '#e2e8f0', borderRadius: '16px', border: '4px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>
              Photo Area
            </div>

            {/* Typography Identity Blueprint */}
            <div>
              <div style={{ fontSize: '14px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Full Identity Name</div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a', margin: '2px 0 15px 0' }}>{data.fullName}</div>
              
              <div style={{ fontSize: '14px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Designated Assignment</div>
              <div style={{ fontSize: '22px', fontWeight: 600, color: data.themeColor, marginTop: '2px' }}>{data.role}</div>
            </div>
          </div>

          {/* Footer Metrics & Machine Readable Barcode Component Layout */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid #f1f5f9', paddingTop: '20px' }}>
            <div style={{ display: 'flex', gap: '30px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Issued</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#334155' }}>{data.issueDate}</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Expires</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#b91c1c' }}>{data.expiryDate}</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Serial Reference ID</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#334155', fontFamily: 'monospace' }}>{data.idNumber}</div>
              </div>
            </div>

            {/* Pseudo-Barcode Block Layout */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '3px', height: '45px', alignItems: 'stretch' }}>
                {[4,2,1,3,1,4,2,3,1,2,4,1,3,2,1,4,2,1,3].map((w, i) => (
                  <div key={i} style={{ width: `${w}px`, backgroundColor: '#0f172a' }} />
                ))}
              </div>
              <div style={{ fontSize: '10px', color: '#64748b', fontFamily: 'monospace', marginTop: '4px' }}>*{data.idNumber}*</div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Absolute CSS Injections targeting True Scale Paper Print Layout Blocks */}
      <style>{`
        @media print {
          body * { visibility: hidden; background: none; }
          #cr80-canvas, #cr80-canvas * { visibility: visible; }
          #cr80-canvas {
            position: absolute;
            left: 0;
            top: 0;
            width: 3.375in !important;
            height: 2.125in !important;
            box-shadow: none !important;
            border: none !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
