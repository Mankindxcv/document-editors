import React, { useState } from 'react';
import { IdCardTemplate } from './engines/CanvasEngine/IdCardTemplate';
import { IdCardData } from './types/canvas';

function App() {
  // Mock operational state for your DevOps dashboard data pipeline
  const [cardData, setCardData] = useState<IdCardData>({
    companyName: "Oracle DevOps Studio",
    fullName: "Seyin DevOps Eng",
    role: "Lead Platform Engineer",
    idNumber: "SR-2026-8941",
    issueDate: "2026-06-08",
    expiryDate: "2031-06-08",
    themeColor: "#059669", // Clean emerald green tone
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', padding: '40px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Workspace Dashboard Header */}
        <header style={{ marginBottom: '30px', borderBottom: '2px solid #e5e7eb', paddingBottom: '15px' }}>
          <h1 style={{ margin: 0, color: '#111827', fontSize: '28px' }}>Studio Platform Pipeline</h1>
          <p style={{ margin: '5px 0 0 0', color: '#6b7280' }}>Testing Module: Fixed-Dimension Canvas Engine</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'start' }}>
          
          {/* Left Column: Direct Property Configuration Form */}
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 20px 0', color: '#374151' }}>Live Identity Controls</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <label style={{ fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>
                Full Name
                <input 
                  type="text" 
                  value={cardData.fullName}
                  onChange={(e) => setCardData({ ...cardData, fullName: e.target.value })}
                  style={{ width: '100%', marginTop: '5px', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
                />
              </label>

              <label style={{ fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>
                Designation Role
                <input 
                  type="text" 
                  value={cardData.role}
                  onChange={(e) => setCardData({ ...cardData, role: e.target.value })}
                  style={{ width: '100%', marginTop: '5px', padding: '8px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' }}
                />
              </label>

              <label style={{ fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>
                Theme Hex Code
                <input 
                  type="color" 
                  value={cardData.themeColor}
                  onChange={(e) => setCardData({ ...cardData, themeColor: e.target.value })}
                  style={{ width: '100%', marginTop: '5px', height: '40px', border: 'none', cursor: 'pointer' }}
                />
              </label>
            </div>
          </div>

          {/* Right Column: Isolated Component Rendering Screen */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '14px', textTransform: 'uppercase', color: '#6b7280', letterSpacing: '1px' }}>
              Pixel-Perfect Viewport
            </h3>
            
            {/* Our Canvas Component */}
            <IdCardTemplate data={cardData} />

            <div style={{ color: '#9ca3af', fontSize: '12px', textAlign: 'center' }}>
              Standard ISO size: 3.375" x 2.125"<br/>
              Ready for asset compilation
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
