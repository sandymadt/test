import { NavLink } from "react-router-dom";

const navigationItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/inventory", label: "Inventory" },
  { to: "/products", label: "Products" },
  { to: "/movements", label: "Movements" },
  { to: "/suppliers", label: "Suppliers" },
];

function AppShell({
  children,
  pageTitle,
  pageEyebrow = "The Precision Architect",
  searchValue,
  onSearchChange,
  searchPlaceholder = "Search...",
  onCreateAction,
  createActionLabel = "+ Create Order",
}) {
  return (
    <div className="inventory-app-shell">
      <aside className="inventory-sidebar">
        <div>
          <div className="brand-block mb-4">
            <div className="brand-mark">■</div>
            <div>
              <div className="brand-title">Inventory Pro</div>
              <div className="brand-subtitle">Enterprise v2.4</div>
            </div>
          </div>

          <nav className="sidebar-nav">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sidebar-link ${isActive ? "is-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer">
          <button type="button" className="cta-button" onClick={onCreateAction}>
            {createActionLabel}
          </button>
          <button type="button" className="sidebar-link sidebar-link--ghost">
            Help Center
          </button>
          <button type="button" className="sidebar-link sidebar-link--ghost">
            Logout
          </button>
        </div>
      </aside>

      <div className="inventory-main">
        <header className="topbar">
          <div>
            <div className="page-eyebrow">{pageEyebrow}</div>
            <h1 className="topbar-title">{pageTitle}</h1>
          </div>

          <div className="topbar-actions">
            {searchValue !== undefined && onSearchChange ? (
              <div className="topbar-search">
                <span className="topbar-search-icon">⌕</span>
                <input
                  type="search"
                  placeholder={searchPlaceholder}
                  value={searchValue}
                  onChange={(event) => onSearchChange(event.target.value)}
                />
              </div>
            ) : null}
            <div className="topbar-icon">◔</div>
            <div className="topbar-icon">⚙</div>
            <div className="topbar-avatar">A</div>
          </div>
        </header>

        <main className="inventory-content">{children}</main>
      </div>
    </div>
  );
}

export default AppShell;