import React from 'react';
import { useFinancial } from '../context/FinancialContext';

const Header = () => {
  const { role, changeRole, theme, toggleTheme } = useFinancial();

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="logo">SS</h1>
        <div className="role-switcher">
          <label htmlFor="role-select">Role:</label>
          <select
            id="role-select"
            value={role}
            onChange={(e) => changeRole(e.target.value)}
            aria-label="Select user role"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
      <div className="header-right">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};

export default React.memo(Header);