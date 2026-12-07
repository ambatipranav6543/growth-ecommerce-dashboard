import React, { useId, useState } from 'react';

export default function DashboardLayout({ children }) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const navId = useId();

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <div className="brand-group">
            <img
              className="brand-mark"
              src="/growth-mark.svg"
              alt="Growth Commerce logo mark"
            />
            <div className="brand-text">
              <span className="brand-name">Growth</span>
              <span className="brand-subtitle">Commerce / Admin</span>
            </div>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isNavOpen}
            aria-controls={navId}
            aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsNavOpen((prev) => !prev)}
          >
            {isNavOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <nav
          id={navId}
          aria-label="Primary navigation"
          className={isNavOpen ? 'dashboard-nav' : 'dashboard-nav dashboard-nav--collapsed'}
        >
          <ul className="nav-list">
            <li>
              <a
                href="#sales-overview"
                className="nav-link nav-link--active"
                aria-current="page"
                onClick={() => setIsNavOpen(false)}
              >
                Overview
              </a>
            </li>
            <li>
              <span className="nav-link">Sales workspace</span>
            </li>
          </ul>
        </nav>
      </aside>

      <main id="sales-overview" className="dashboard-main">
        <div className="dashboard-grid">
          <header className="page-header">
            <h1>Sales overview</h1>
            <p className="page-subtitle">November 2026 / All transactions</p>
          </header>

          {children}
        </div>
      </main>
    </div>
  );
}
