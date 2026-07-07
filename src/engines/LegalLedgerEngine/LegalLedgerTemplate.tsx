import React from 'react';

export interface LegalLedgerData {
  caseTitle: string;
  caseReference: string;
  tribunalAuthority: string;
  lodgmentDate: string;
  applicantName: string;
  incidentDate: string;
  incidentLocation: string;
  statementSummary: string;
  legalRepresentative: string;
}

export function LegalLedgerTemplate({ data }: { data: LegalLedgerData }) {
  return (
    <div style={{ padding: '20px', width: '100%', maxWidth: '800px', margin: '0 auto' }}>
      <button 
        onClick={() => window.print()} 
        style={{ marginBottom: '20px', padding: '10px 20px', backgroundColor: '#0f172a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', display: 'block', marginLeft: 'auto' }}
      >
        🖨️ Export Case Dossier (PDF)
      </button>

      {/* Official Legal Document Body Layout */}
      <div 
        id="legal-document-canvas"
        style={{
          backgroundColor: '#ffffff',
          padding: '2.5in 2in 2in 2in', // Standard legal margins
          border: '1px solid #cbd5e1',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
          fontFamily: '"Times New Roman", Times, serif',
          color: '#000000',
          lineHeight: '1.6',
          fontSize: '12pt',
          boxSizing: 'border-box',
          position: 'relative'
        }}
      >
        {/* Top Court / Authority Header Panel */}
        <div style={{ textAlign: 'center', marginBottom: '40px', borderBottom: '2px solid #000', paddingBottom: '20px' }}>
          <div style={{ fontSize: '16pt', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {data.tribunalAuthority || 'BEFORE THE IMMIGRATION AND ASYLUM TRIBUNAL'}
          </div>
          <div style={{ fontSize: '11pt', marginTop: '5px', fontStyle: 'italic' }}>
            Official Legal Evidence & Case Narrative Registry
          </div>
        </div>

        {/* Case Metadata Matrix Block */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '35px', padding: '15px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
          <div>
            <strong>CASE MATTERS REF:</strong> {data.caseReference || 'UNASSIGNED'}<br />
            <strong>APPLICANT ENTITY:</strong> {data.applicantName || 'NOT SPECIFIED'}<br />
            <strong>LODGMENT TIMESTAMP:</strong> {data.lodgmentDate || 'PENDING'}
          </div>
          <div style={{ borderLeft: '1px solid #cbd5e1', paddingLeft: '20px' }}>
            <strong>MATTER TITLE:</strong><br />
            <span style={{ textTransform: 'uppercase', fontWeight: 'bold' }}>{data.caseTitle || 'IN THE MATTER OF COMPLIANCE VERIFICATION'}</span>
          </div>
        </div>

        {/* Formal Legal Warning Header Segment */}
        <div style={{ marginBottom: '30px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase' }}>
            I. STATUTORY RECORD & INCIDENT STATEMENT
          </h4>
          <p style={{ textIndent: '0.5in', textAlign: 'justify', margin: '0 0 15px 0' }}>
            The applicant, <span style={{ fontWeight: 'bold' }}>{data.applicantName}</span>, hereby submits this formal narrative statement as structural backup documentation in support of proceedings scheduled on or after <span style={{ fontWeight: 'bold' }}>{data.lodgmentDate}</span>.
          </p>
        </div>

        {/* Core Case Evidence Parameters Table Layout */}
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '35px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f1f5f9' }}>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'left', fontSize: '11pt' }}>Factual Vector Parameter</th>
              <th style={{ border: '1px solid #000', padding: '8px', textAlign: 'left', fontSize: '11pt' }}>Registered Case Data Metric</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 'bold' }}>Primary Incident Occurrence Date</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>{data.incidentDate || 'Verified Ledger Sync'}</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 'bold' }}>Primary Incident Location Geozone</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>{data.incidentLocation || 'Global Deployment Sector'}</td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #000', padding: '8px', fontWeight: 'bold' }}>Legal Record Custodian</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>{data.legalRepresentative || 'Self-Represented Counsel'}</td>
            </tr>
          </tbody>
        </table>

        {/* Narrative Block Segment */}
        <div style={{ marginBottom: '40px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase' }}>
            II. EVIDENCE CASE BRIEF & TIMELINE LOG
          </h4>
          <div style={{ padding: '15px', border: '1px dashed #000', borderRadius: '4px', whiteSpace: 'pre-wrap', textAlign: 'justify', minHeight: '150px', fontSize: '11pt', fontStyle: 'italic' }}>
            {data.statementSummary || 'No case narrative has been saved into this documentation index panel yet.'}
          </div>
        </div>

        {/* Official Notary / Verification Execution Blocks */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '60px', paddingTop: '40px' }}>
          <div style={{ width: '220px', textAlign: 'center' }}>
            <div style={{ borderBottom: '1px solid #000', height: '40px' }}></div>
            <div style={{ fontSize: '10pt', marginTop: '5px', fontWeight: 'bold' }}>Applicant Affirmation Signature</div>
          </div>
          <div style={{ width: '220px', textAlign: 'center', border: '2px solid #b91c1c', padding: '10px', color: '#b91c1c', borderRadius: '8px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10pt', letterSpacing: '0.5px' }}>
            Official Ledger Verification Stamp
          </div>
        </div>
      </div>
    </div>
  );
}
