import { useInventory } from '../context/InventoryContext';

export default function SuppliersPage() {
  const { categories } = useInventory();

  return (
    <div className="page-stack">
      <div className="hero-card">
        <div>
          <h2>Suppliers</h2>
        </div>
      </div>
      <div className="panel-card">
        <div className="table-header">
          <div>
            <h2>Product categories</h2>
          </div>
        </div>
        {categories.length ? (
          <div className="category-chips">
            {categories.map((category) => (
              <span key={category} className="category-chip">
                {category}
              </span>
            ))}
          </div>
        ) : (
          <div className="panel-empty panel-empty-compact">Categories will appear once products are added.</div>
        )}
      </div>
    </div>
  );
}
