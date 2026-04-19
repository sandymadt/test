import { useInventory } from '../context/InventoryContext';

export default function MovementsPage() {
  const { products, lowStockProducts } = useInventory();

  return (
    <div className="page-stack">
      <div className="hero-card">
        <div>
          <h2>Movements</h2>
        </div>
      </div>
      <div className="panel-card">
        <div className="stats-grid stats-grid-compact">
          <div className="stat-card">
            <div className="stat-label">Tracked products</div>
            <div className="stat-value">{products.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Low stock</div>
            <div className="stat-value">{lowStockProducts.length}</div>
          </div>
        </div>
        <div className="panel-empty panel-empty-compact">No movement history yet.</div>
      </div>
    </div>
  );
}
