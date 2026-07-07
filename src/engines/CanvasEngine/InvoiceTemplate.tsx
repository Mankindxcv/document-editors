import React from 'react';
export function InvoiceTemplate({ data }: { data: any }) {
  return (
    <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', width: '100%', maxWidth: '500px', fontFamily: 'monospace' }}>
      <h2 style={{ borderBottom: '2px solid #3b82f6', paddingBottom: '10px' }}>INVOICE</h2>
      <p><strong>Issuer:</strong> {data.companyName}</p>
      <p><strong>Client:</strong> {data.fullName}</p>
      <p><strong>Invoice ID:</strong> INV-{data.idNumber}</p>
      <hr style={{ border: '0', borderTop: '1px dashed #ccc' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '16px' }}>
        <span>Total Due:</span>
        <span style={{ color: '#3b82f6' }}>$1,250.00</span>
      </div>
    </div>
  );
}
