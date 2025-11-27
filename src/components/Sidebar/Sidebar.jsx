import React from 'react';
import './Sidebar.css';

const Sidebar = ({ onToggleDarkMode, isDarkMode, isExpanded, onToggleSidebar, onHistoryClick }) => {
  const historyItems = [
    'Homepage DOM Validation - Production',
    'Checkout Page Visual Regression',
    'Full Sitemap Performance Benchmark - V1',
    'Product Detail Page Comparison',
    'UI Consistency Test',
    'Login Flow Accessibility Check',
    'Cart Page DOM & Visual Hybrid Test',
    'Mobile View Visual Snapshot Test'
  ];

  return (
    <aside className={`sidebar ${isExpanded ? 'expanded' : 'minimized'}`}>
      {/* Brand Header */}
      <div className="sidebar-header">
        <div className="brand">
          <button className="brand-toggle" onClick={onToggleSidebar} aria-label="Toggle sidebar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
            </svg>
          </button>
          {isExpanded && <span className="brand-name">Test Agentic AI</span>}
        </div>
      </div>

      {/* Search Bar - Only in expanded mode */}
      {isExpanded && (
        <div className="search-container">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search"
          />
        </div>
      )}

      {/* Search Icon - Only in minimized mode */}
      {!isExpanded && (
        <div className="search-icon-minimized" title="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
      )}

      {/* History Section */}
      <div className="history-section">
        {isExpanded ? (
          <h3 className="history-title">HISTORY</h3>
        ) : (
          <div className="history-icon-header" title="History">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12h6M9 16h6M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
            </svg>
          </div>
        )}
        <ul className="history-list">
          {historyItems.map((item, index) => (
            <li
              key={index}
              className="history-item"
              title={isExpanded ? '' : item}
              onClick={() => onHistoryClick && onHistoryClick(item)}
            >
              {isExpanded && (
                <svg className="history-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 12h6M9 16h6M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z" />
                </svg>
              )}
              {isExpanded && <span>{item}</span>}
              {!isExpanded && <div className="history-item-dot"></div>}
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Section */}
      <div className="sidebar-bottom">
        {/* Dark Mode Toggle */}
        <button className="dark-mode-toggle" onClick={onToggleDarkMode} title={isExpanded ? '' : (isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode')}>
          {isExpanded && <span>{isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>}
          <svg className="toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isDarkMode ? (
              <><circle cx="12" cy="12" r="5" /><line x1="12" x2="12" y1="1" y2="3" /><line x1="12" x2="12" y1="21" y2="23" /><line x1="4.22" x2="5.64" y1="4.22" y2="5.64" /><line x1="18.36" x2="19.78" y1="18.36" y2="19.78" /><line x1="1" x2="3" y1="12" y2="12" /><line x1="21" x2="23" y1="12" y2="12" /><line x1="4.22" x2="5.64" y1="19.78" y2="18.36" /><line x1="18.36" x2="19.78" y1="5.64" y2="4.22" /></>
            ) : (
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            )}
          </svg>
        </button>

        {/* User Profile */}
        <div className="user-profile">
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Andria"
            alt="User avatar"
            className="user-avatar"
          />
          {isExpanded && (
            <>
              <div className="user-info">
                <div className="user-name">Andria Joe</div>
                <div className="user-title">Test Engineer XA</div>
              </div>
              <button className="user-menu-btn" aria-label="Logout" title="Logout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" x2="9" y1="12" y2="12" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
