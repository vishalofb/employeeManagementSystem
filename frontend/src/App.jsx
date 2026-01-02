import React from 'react';
import DepartmentForm from './components/DepartmentForm';
import EmployeeForm from './components/EmployeeForm';
import EmployeeSearch from './components/EmployeeSearch';
import { Users, LayoutDashboard, Sparkles } from 'lucide-react';

function App() {

  return (
    <div className="premium-container">
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '3rem',
        padding: '2rem',
        borderRadius: '1.5rem',
        background: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
        boxShadow: '0 10px 30px -5px rgba(139, 92, 246, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            background: 'white',
            padding: '0.75rem',
            borderRadius: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#8b5cf6',
            boxShadow: '0 4px 6px rgba(139, 92, 246, 0.2)'
          }}>
            <Users size={32} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0, letterSpacing: '-0.025em', color: 'white' }}>
              Employee Portal
            </h1>
            <p style={{ fontSize: '0.875rem', opacity: 0.95, margin: 0, color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={14} />
              Smart Management System
            </p>
          </div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.15)', padding: '0.75rem 1.25rem', borderRadius: '0.75rem', fontSize: '0.875rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', backdropFilter: 'blur(10px)' }}>
          <LayoutDashboard size={18} />
          Dashboard
        </div>
      </header>

      <main>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          <DepartmentForm />
          <EmployeeForm />
        </div>

        <div style={{ marginTop: '2rem' }}>
          <EmployeeSearch />
        </div>
      </main>

      <footer style={{ marginTop: '5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.875rem', paddingBottom: '2rem' }}>
        <p>© 2025 Employee Management System • Real-time Search Powered by Elasticsearch</p>
      </footer>
    </div>
  );
}

export default App;
