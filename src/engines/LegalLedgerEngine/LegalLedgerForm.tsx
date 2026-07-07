import React from 'react';
import { LegalLedgerData } from './LegalLedgerTemplate';

interface FormProps {
  data: LegalLedgerData;
  onChange: (data: LegalLedgerData) => void;
}

export function LegalLedgerForm({ data, onChange }: FormProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Tribunal / Court Authority Title</label>
        <input type="text" name="tribunalAuthority" value={data.tribunalAuthority} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Official Case Matter Title</label>
        <input type="text" name="caseTitle" value={data.caseTitle} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Case Reference ID</label>
          <input type="text" name="caseReference" value={data.caseReference} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Lodgment Date</label>
          <input type="date" name="lodgmentDate" value={data.lodgmentDate} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        </div>
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Full Applicant / Principal Name</label>
        <input type="text" name="applicantName" value={data.applicantName} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Incident Occurrence Date</label>
          <input type="date" name="incidentDate" value={data.incidentDate} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Incident Location / Zone</label>
          <input type="text" name="incidentLocation" value={data.incidentLocation} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        </div>
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Legal Representative / Legal Counsel</label>
        <input type="text" name="legalRepresentative" value={data.legalRepresentative} onChange={handleInputChange} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '13px', color: '#475569' }}>Case Statement / Chronological Evidence Summary</label>
        <textarea name="statementSummary" value={data.statementSummary} onChange={handleInputChange} rows={5} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'sans-serif', fontSize: '14px', resize: 'vertical' }} />
      </div>
    </div>
  );
}
