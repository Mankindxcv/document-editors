import React from 'react';
import { IdCardData } from '../../types/canvas';

interface IdCardProps {
  data: IdCardData;
}

export const IdCardTemplate: React.FC<IdCardProps> = ({ data }) => {
  const primaryColor = data.themeColor || '#2563eb';

  return (
    <div 
      className="id-card-container"
      style={{
        width: '3.375in',
        height: '2.125in',
        border: '1px solid #e5e7eb',
        borderRadius: '0.125in',
        backgroundColor: '#ffffff',
        position: 'relative',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        fontFamily: "sans-serif",
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '0.55in', backgroundColor: primaryColor, padding: '0.1in 0.15in', display: 'flex', alignItems: 'center', boxSizing: 'border-box' }}>
        <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '0.14in', letterSpacing: '0.5px', textTransform: 'uppercase' }}>{data.companyName}</div>
      </div>
      <div style={{ position: 'absolute', top: '0.75in', left: '0.15in', width: '0.85in', height: '1.05in', border: `2px solid ${primaryColor}`, borderRadius: '0.0625in', backgroundColor: '#f3f4f6', backgroundImage: data.avatarUrl ? `url(${data.avatarUrl})` : 'none', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {!data.avatarUrl && <span style={{ fontSize: '0.1in', color: '#9ca3af', textAlign: 'center', padding: '5px' }}>PHOTO</span>}
      </div>
      <div style={{ position: 'absolute', top: '0.75in', left: '1.15in', right: '0.15in', display: 'flex', flexDirection: 'column', gap: '0.04in' }}>
        <div>
          <div style={{ fontSize: '0.08in', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>Name</div>
          <div style={{ fontSize: '0.16in', fontWeight: 700, color: '#111827', lineHeight: 1.1 }}>{data.fullName}</div>
        </div>
        <div>
          <div style={{ fontSize: '0.08in', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>Designation</div>
          <div style={{ fontSize: '0.12in', fontWeight: 600, color: primaryColor }}>{data.role}</div>
        </div>
        <div style={{ display: 'flex', gap: '0.15in', marginTop: '0.04in' }}>
          <div>
            <div style={{ fontSize: '0.07in', color: '#9ca3af', textTransform: 'uppercase' }}>ID Number</div>
            <div style={{ fontSize: '0.09in', fontWeight: 700, color: '#374151' }}>{data.idNumber}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.07in', color: '#9ca3af', textTransform: 'uppercase' }}>Expires</div>
            <div style={{ fontSize: '0.09in', fontWeight: 600, color: '#dc2626' }}>{data.expiryDate}</div>
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '0.28in', borderTop: '1px dashed #e5e7eb', backgroundColor: '#f9fafb', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 0.15in', boxSizing: 'border-box' }}>
        <span style={{ fontSize: '0.07in', color: '#9ca3af', fontWeight: 500 }}>SECURITY VERIFIED</span>
        <div style={{ width: '0.8in', height: '0.12in', background: 'repeating-linear-gradient(90deg, #333, #333 2px, #fff 2px, #fff 4px)' }} />
      </div>
    </div>
  );
};
