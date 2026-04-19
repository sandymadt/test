import AppShell from "../layouts/AppShell";
import { useNavigate } from "react-router-dom";
import { useInventory } from "../context/InventoryContext";

function MovementsPage() {
  const navigate = useNavigate();
  const { products, lowStockProducts, loading } = useInventory();

  const recentMovements = products
    .map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      quantity: product.quantity,
      createdAt: product.createdAt,
    }))
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
    .slice(0, 8);

  return (
    <AppShell
      pageTitle="Movements"
      searchPlaceholder="Search transactions..."
      onCreateAction={() => navigate("/inventory")}
    >
      <section className="hero-row">
        <div>
          <p className="hero-label">Transactions</p>
          <h2 className="hero-title">Track stock inflow, outflow, and adjustments.</h2>
          <p className="hero-copy">
            This section is reserved for movement history, order flow, and restock events.
          </p>
        </div>
      </section>

      <section className="dashboard-grid dashboard-grid--single">
        <div className="inventory-table-card">
          <div className="inventory-table-header">
            <h3>Movement Log</h3>
            <div className="inventory-table-subtitle">Recent stock-affecting product entries from current inventory data.</div>
          </div>
          <div className="alert-list">
            {loading ? (
              <div className="empty-side-note">Loading movement feed...</div>
            ) : recentMovements.length > 0 ? (
              recentMovements.map((item) => (
                <div key={item.id} className="alert-item">
                  <strong>{item.name}</strong>
                  <span>{item.category}</span>
                  <span>
                    Qty {item.quantity} | Updated {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            ) : (
              <div className="empty-side-note">No movement data yet. Add products to generate activity.</div>
            )}
          </div>
        </div>

        <div className="dashboard-side-panel">
          <div className="side-card side-card--dark">
            <div className="side-card-title">Quick Actions</div>
            <div className="quick-action-grid">
              <button type="button" onClick={() => navigate("/inventory")}>Add Stock</button>
              <button type="button">Shipment</button>
              <button type="button">Edit Details</button>
              <button type="button">Low: {lowStockProducts.length}</button>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

export default MovementsPage;