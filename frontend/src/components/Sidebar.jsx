import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ width: '32px', height: '32px', background: 'var(--accent-primary)', borderRadius: '8px' }}></div>
        <h2 style={{ fontSize: '1.25rem' }}>FinanceApp</h2>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <NavLink 
          to="/dashboard" 
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            color: isActive ? '#fff' : 'var(--text-secondary)',
            background: isActive ? 'var(--bg-glass)' : 'transparent',
            textDecoration: 'none',
            fontWeight: 500,
            transition: 'all 0.2s',
          })}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink 
          to="/transactions" 
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            color: isActive ? '#fff' : 'var(--text-secondary)',
            background: isActive ? 'var(--bg-glass)' : 'transparent',
            textDecoration: 'none',
            fontWeight: 500,
            transition: 'all 0.2s',
          })}
        >
          <ReceiptText size={20} />
          Transactions
        </NavLink>
      </nav>

      <div style={{ padding: '1rem', background: 'var(--bg-glass)', borderRadius: '12px', marginTop: 'auto' }}>
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{user?.name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{user?.email}</div>
          <span className={`badge badge-${user?.role === 'admin' ? 'admin' : user?.role === 'analyst' ? 'income' : 'expense'}`}>
            {user?.role}
          </span>
        </div>
        <button className="btn btn-outline" style={{ width: '100%' }} onClick={handleLogout}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
