'use client';
import { Menu, Bell, Search, Shield } from 'lucide-react';

export default function Header({ title, subtitle, onMenuToggle }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuToggle} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <div>
          <div className="header-title">{title}</div>
          {subtitle && <div className="header-subtitle">{subtitle}</div>}
        </div>
      </div>
      <div className="header-right">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(6, 182, 212, 0.08)',
          border: '1px solid rgba(6, 182, 212, 0.15)',
          borderRadius: 'var(--radius-full)',
          padding: '5px 14px',
          fontSize: '11px',
          fontWeight: 600,
          color: 'var(--sovereign-secondary)',
        }}>
          <Shield size={12} />
          SOVEREIGN MODE
        </div>
        <button className="btn btn-icon btn-secondary" aria-label="Search">
          <Search size={16} />
        </button>
        <div style={{ position: 'relative' }}>
          <button className="btn btn-icon btn-secondary" aria-label="Notifications">
            <Bell size={16} />
          </button>
          <span style={{
            position: 'absolute',
            top: 4,
            right: 4,
            width: 7,
            height: 7,
            background: 'var(--color-danger)',
            borderRadius: '50%',
            border: '1.5px solid var(--bg-primary)',
          }} />
        </div>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--sovereign-primary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '13px',
          fontWeight: 700,
          color: 'white',
          cursor: 'pointer',
        }}>
          SV
        </div>
      </div>
    </header>
  );
}
