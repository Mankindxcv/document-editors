import React, { useState } from 'react';

// Import ID Card Module Engine
import { IdCardTemplate, IdCardData } from './src/engines/IdCardEngine/IdCardTemplate';
import { IdCardForm } from './src/engines/IdCardEngine/IdCardForm';

// Import Legal Case Ledger Module Engine
import { LegalLedgerTemplate, LegalLedgerData } from './src/engines/LegalLedgerEngine/LegalLedgerTemplate';
import { LegalLedgerForm } from './src/engines/LegalLedgerEngine/LegalLedgerForm';

type ActiveModule = 'idcard' | 'legal';

function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('idcard');

  // Module State Profiles
  const [idCardState, setIdCardState] = useState<IdCardData>({
    companyName: "Oracle DevOps Studio",
    fullName: "Seyin DevOps Eng",
    role: "Lead Platform Engineer",
    idNumber: "SR-2026-8941",
    clearanceLevel: "ALPHA-1",
    issueDate: "2026-06-08",
    expiryDate: "2031-06-08",
    themeColor: "#059669"
  });

  const [legalState, setLegalState] = useState<LegalLedgerData>({
    caseTitle: "Matter of Operational Asylum Documentation Backup",
    caseReference: "ASY-2026-77A1",
    tribunalAuthority: "High-Tier Judicial Compliance Tribunal",
    lodgmentDate: "2026-06-08",
    applicantName: "Seyin DevOps Eng",
    incidentDate: "2026-05-12",
    incidentLocation: "Sector-4 Virtual Filesystem Matrix",
    legalRepresentative: "DevOps Global Legal Counsel Group",
    statementSummary: "The applicant asserts that the file synchronization layers within the Windows OneDrive cluster were systematically caching local file trees incorrectly. This structural breakdown created data loops, presenting a clear operational hazard to the frontend deployment node pipelines. Immediate isolation into a native Linux server topology was executed to protect operational data integrity."
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', color: '#0f172a', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', display: 'flex', flexDirection: 'column' }}>
      
      {/* SaaS Universal Dashboard Navigation Top-Bar */}
      <nav style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '30px', height: '30px', backgroundColor: '#0f172a', borderRadius: '6px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>D</div>
          <span style={{ fontSize: '16px', fontWeight: 700 }}>DocuEngine Registry Workspace</span>
        </div>

        {/* Global Cluster App Navigation Tabs */}
        <div style={{ display: 'flex', backgroundColor: '#e2e8f0', padding: '4px', borderRadius: '8px' }}>
          <button onClick={() => setActiveModule('idcard')} style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', backgroundColor: activeModule === 'idcard' ? '#fff' : 'transparent', color: activeModule === 'idcard' ? '#0f172a' : '#475569', boxShadow: activeModule === 'idcard' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}>
            🪪 Print-Ready CR-80 ID Engine
          </button>
          <button onClick={() => setActiveModule('legal')} style={{ padding: '6px 14px', borderRadius: '6px', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', backgroundColor: activeModule === 'legal' ? '#fff' : 'transparent', color: activeModule === 'legal' ? '#0f172a' : '#475569', boxShadow: activeModule === 'legal' ? '0 1px 2px rgba(0,0,0,0.05)' : 'none' }}>
            ⚖️ Legal Case & Asylum Ledger
          </button>
        </div>
      </nav>

      {/* Workspace Matrix Workbench Split */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '420px 1fr', overflow: 'hidden' }}>
        
        {/* Left Control Column Form Deck Panel */}
        <div style={{ backgroundColor: '#ffffff', borderRight: '1px solid #e2e8f0', padding: '30px', overflowY: 'auto', boxSizing: 'border-box', height: 'calc(100vh - 61px)' }}>
          <h2 style={{ marginTop: 0, marginBottom: '20px', fontSize: '18px', fontWeight: 700, borderBottom: '2px solid #f1f5f9', paddingBottom: '10px', textTransform: 'capitalize' }}>
            {activeModule === 'idcard' ? 'CR-80 Identity Blueprint' : 'Case Ledger Metadata'}
          </h2>
          {activeModule === 'idcard' && <IdCardForm data={idCardState} onChange={setIdCardState} />}
          {activeModule === 'legal' && <LegalLedgerForm data={legalState} onChange={setLegalState} />}
        </div>

        {/* Right Column: High-Fidelity Sandbox Canvas Preview Box with responsive transform scaling */}
        <div style={{ padding: '40px', overflowY: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', height: 'calc(100vh - 61px)', boxSizing: 'border-box' }}>
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            {activeModule === 'idcard' ? (
              /* ID Card Canvas Rescaling Window Wrapper */
              <div style={{ transform: 'scale(0.75)', transformOrigin: 'top center', width: '1012px', height: '638px' }}>
                <IdCardTemplate data={idCardState} />
              </div>
            ) : (
              /* Legal Case Ledger Frame Panel wrapper */
              <div style={{ width: '100%' }}>
                <LegalLedgerTemplate data={legalState} />
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
