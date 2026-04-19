import AppShell from "../layouts/AppShell";
import { useNavigate } from "react-router-dom";
import { useInventory } from "../context/InventoryContext";

function SuppliersPage() {
  const navigate = useNavigate();
  const { products, lowStockProducts, loading } = useInventory();

  const categoryLoad = Object.entries(
    products.reduce((accumulator, product) => {
      const key = product.category || "Uncategorized";
      if (!accumulator[key]) {
        accumulator[key] = 0;
      }
      accumulator[key] += product.quantity;
      return accumulator;
    }, {})
  )
    .map(([category, quantity]) => ({ category, quantity }))
    .sort((left, right) => right.quantity - left.quantity)
    .slice(0, 6);

  return (
    <AppShell
      pageTitle="Suppliers"
      searchPlaceholder="Search suppliers..."
      onCreateAction={() => navigate("/inventory")}
    >
      <section className="hero-row">
        <div>
          <p className="hero-label">Vendor network</p>
          <h2 className="hero-title">Keep sourcing, pricing, and lead times visible.</h2>
          <p className="hero-copy">
            This page is prepared for supplier records, contact details, and procurement workflows.
          </p>
        </div>
      </section>

      <section className="dashboard-grid dashboard-grid--single">
        <div className="inventory-table-card">
          <div className="inventory-table-header">
            <h3>Supplier Directory</h3>
            <div className="inventory-table-subtitle">Category-level demand signals based on current inventory records.</div>
          </div>
          <div className="alert-list">
            {loading ? (
              <div className="empty-side-note">Loading supplier signals...</div>
            ) : categoryLoad.length > 0 ? (
              categoryLoad.map((row) => (
                <div key={row.category} className="alert-item">
                  <strong>{row.category}</strong>
                  <span>Total stock units: {row.quantity}</span>
                  <span>Potential sourcing group for this category.</span>
                </div>
              ))
            ) : (
              <div className="empty-side-note">No category data available yet.</div>
            )}
          </div>
        </div>

        <div className="dashboard-side-panel">
          <div className="side-card">
            <div className="side-card-title">Procurement</div>
            <p className="side-card-copy">Low-stock products requiring supplier action: {lowStockProducts.length}</p>
            <p className="side-card-copy">Tracked categories: {new Set(products.map((item) => item.category)).size}</p>
            <button type="button" className="btn btn-dark mt-2" onClick={() => navigate("/inventory")}>Open Inventory</button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

export default SuppliersPage;