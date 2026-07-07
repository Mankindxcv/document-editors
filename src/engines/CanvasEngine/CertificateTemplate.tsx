import React from 'react';
export function CertificateTemplate({ data }: { data: any }) {
  return (
    <div style={{ background: '#fff', padding: '40px', borderRadius: '4px', border: '10px double #b45309', width: '100%', maxWidth: '550px', textAlign: 'center', boxSizing: 'border-box' }}>
      <h1 style={{ color: '#b45309', fontFamily: 'Georgia, serif', margin: '0 0 10px 0' }}>Certificate of Excellence</h1>
      <p style={{ fontStyle: 'italic', margin: '20px 0' }}>This architectural document proudly certifies that</p>
      <h2 style={{ borderBottom: '1px solid #b45309', display: 'inline-block', paddingBottom: '5px', margin: '0' }}>{data.fullName}</h2>
      <p style={{ margin: '20px 0' }}>has successfully verified operational status as a</p>
      <p style={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{data.role}</p>
      <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '30px' }}>Issued by: {data.companyName} — Token: {data.idNumber}</p>
    </div>
  );
}
