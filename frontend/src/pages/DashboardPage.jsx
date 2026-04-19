import AppShell from "../layouts/AppShell";
import { useInventory } from "../context/InventoryContext";
import { formatCurrencyINR } from "../utils/currency";

function DashboardPage() {
  const { stats, lowStockProducts, products, loading } = useInventory();

  const dashboardStats = [
    { label: "Total asset value", value: formatCurrencyINR(stats.totalValue) },
    { label: "Low stock items", value: stats.lowStock.toLocaleString() },
    { label: "Out of stock", value: stats.outOfStock.toLocaleString() },
    { label: "Total products", value: stats.products.toLocaleString() },
  ];

  const topProducts = [...products]
    .sort((left, right) => right.quantity * right.price - left.quantity * left.price)
    .slice(0, 6);

  return (
    <AppShell
      pageTitle="Dashboard"
      searchPlaceholder="Global system search..."
      onCreateAction={() => window.alert("Create order flow can be wired here.")}
    >
      <section className="hero-row">
        <div>
          <p className="hero-label">Inventory Overview</p>
          <h2 className="hero-title">Operational snapshot across stock, alerts, and order flow.</h2>
          <p className="hero-copy">
            Review KPIs, active alerts, and quick management actions before drilling into inventory records.
          </p>
        </div>
      </section>

      <section className="stats-row">
        {dashboardStats.map((stat) => (
          <article key={stat.label} className="stat-card stat-card--ink">
            <div className="stat-label-upper">{stat.label}</div>
            <div className="stat-value-large">{stat.value}</div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--single">
        <div className="inventory-table-card">
          <div className="inventory-table-header">
            <h3>Inventory Flow Analysis</h3>
            <div className="inventory-table-subtitle">Top products by stock value (quantity x unit price).</div>
          </div>
          <div className="alert-list">
            {loading ? (
              <div className="empty-side-note">Loading dashboard metrics...</div>
            ) : topProducts.length > 0 ? (
              topProducts.map((product) => (
                <div key={product.id} className="alert-item">
                  <strong>{product.name}</strong>
                  <span>{product.category}</span>
                  <span>
                    {product.quantity} units x {formatCurrencyINR(product.price)} = {formatCurrencyINR(product.quantity * product.price)}
                  </span>
                </div>
              ))
            ) : (
              <div className="empty-side-note">No products available yet.</div>
            )}
          </div>
        </div>

        <div className="dashboard-side-panel">
          <div className="side-card">
            <div className="side-card-title">Critical Restock</div>
            {lowStockProducts.length > 0 ? (
              <div className="alert-list">
                {lowStockProducts.slice(0, 4).map((product) => (
                  <div key={product.id} className="alert-item">
                    <strong>{product.name}</strong>
                    <span>{product.category}</span>
                    <span>
                      {product.quantity} in stock, min {product.minStock}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="side-card-copy">No critical restock alerts right now.</p>
            )}
          </div>
          <div className="side-card side-card--featured">
            <div className="featured-kpi">94.8% Capacity</div>
            <p>Optimized storage configuration active.</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

export default DashboardPage;