export default function AppShell({ activePage, onNavigate, navigation, children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">IM</div>
          <div>
            <div className="brand-title">Inventory Management</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`sidebar-link ${activePage === item.key ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="cta-button" onClick={() => onNavigate('inventory')}>
            Manage inventory
          </button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <h1 className="topbar-title">Inventory control</h1>
          </div>
        </header>

        <section className="content-grid">{children}</section>
      </main>
    </div>
  );
}
