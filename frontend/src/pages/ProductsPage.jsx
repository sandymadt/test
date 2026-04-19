import AppShell from "../layouts/AppShell";
import { useNavigate } from "react-router-dom";
import { useInventory } from "../context/InventoryContext";
import { formatCurrencyINR } from "../utils/currency";

function ProductsPage() {
  const navigate = useNavigate();
  const { products, lowStockProducts, loading } = useInventory();

  const newestProducts = products.slice(0, 6);

  return (
    <AppShell
      pageTitle="Products"
      searchPlaceholder="Search products..."
      onCreateAction={() => navigate("/inventory")}
    >
      <section className="hero-row">
        <div>
          <p className="hero-label">Catalog</p>
          <h2 className="hero-title">Master product records and supplier-ready details.</h2>
          <p className="hero-copy">
            Use the inventory page to add or edit products, then return here for a cleaner catalog view.
          </p>
        </div>
      </section>

      <section className="dashboard-grid dashboard-grid--single">
        <div className="inventory-table-card">
          <div className="inventory-table-header">
            <h3>Product Detail Workspace</h3>
            <div className="inventory-table-subtitle">Latest product records synced from the inventory API.</div>
          </div>
          <div className="alert-list">
            {loading ? (
              <div className="empty-side-note">Loading products...</div>
            ) : newestProducts.length > 0 ? (
              newestProducts.map((product) => (
                <div key={product.id} className="alert-item">
                  <strong>{product.name}</strong>
                  <span>{product.category}</span>
                  <span>
                    Qty {product.quantity} | Min {product.minStock} | {formatCurrencyINR(product.price)}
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
            <div className="side-card-title">Inventory Snapshot</div>
            <p className="side-card-copy">Total products: {products.length}</p>
            <p className="side-card-copy">Low stock alerts: {lowStockProducts.length}</p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}

export default ProductsPage;