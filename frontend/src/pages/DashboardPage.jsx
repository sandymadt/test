import { formatCurrency } from '../utils/currency';
import { useInventory } from '../context/InventoryContext';

export default function DashboardPage() {
  const { products, lowStockProducts, dataSource, loading } = useInventory();

  const totalProducts = products.length;
  const lowStockCount = lowStockProducts.length;
  const totalInventoryValue = products.reduce((sum, product) => sum + Number(product.price || 0) * Number(product.quantity || 0), 0);
  const categoryCount = new Set(products.map((product) => product.category)).size;

  return (
    <div className="page-stack">
      <div className="hero-card hero-card-accent">
        <div>
          <h2>Inventory overview</h2>
        </div>
        <div className="source-pill">Source: {dataSource}</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Products</div>
          <div className="stat-value">{loading ? '...' : totalProducts}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Low stock</div>
          <div className="stat-value">{loading ? '...' : lowStockCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Categories</div>
          <div className="stat-value">{loading ? '...' : categoryCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Inventory value</div>
          <div className="stat-value">{loading ? '...' : formatCurrency(totalInventoryValue)}</div>
        </div>
      </div>

      <div className="panel-card">
        <div className="table-header">
          <div>
            <h2>Products needing replenishment</h2>
          </div>
        </div>
        {lowStockProducts.length ? (
          <div className="alert-list">
            {lowStockProducts.map((product) => (
              <div key={product.id} className="alert-item">
                <strong>{product.name}</strong>
                <span>
                  {product.quantity} in stock, min {product.minStock} - {product.category}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="panel-empty panel-empty-compact">No low stock items right now.</div>
        )}
      </div>
    </div>
  );
}
