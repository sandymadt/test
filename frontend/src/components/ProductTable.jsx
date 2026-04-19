import { formatCurrencyINR } from "../utils/currency";

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="inventory-table-card">
      <div className="inventory-table-header">
        <h3>Product List</h3>
        <div className="inventory-table-subtitle">Products, stock counts, pricing, and stock health at a glance.</div>
      </div>

      <div className="table-responsive">
        <table className="table table-borderless align-middle mb-0 inventory-table enterprise-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th className="text-end">Current Stock</th>
              <th className="text-end">Unit Price</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => {
              const isLowStock = product.quantity <= product.minStock;
              const statusLabel = isLowStock ? "Low Stock" : "In Stock";
              const statusClass = isLowStock ? "badge-status badge-status--warning" : "badge-status badge-status--success";
              const sku = `${product.category.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, "0")}`;

              return (
                <tr key={product.id} className={isLowStock ? "table-row-is-low" : ""}>
                  <td>
                    <div className="product-cell">
                      <div className="product-avatar">{product.name.slice(0, 1).toUpperCase()}</div>
                      <div>
                        <div className="product-name">{product.name}</div>
                        <div className="product-meta">Updated {new Date(product.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </td>
                  <td className="mono-cell">{sku}</td>
                  <td>{product.category}</td>
                  <td className={`text-end stock-cell ${isLowStock ? "stock-cell--low" : ""}`}>{product.quantity}</td>
                  <td className="text-end">{formatCurrencyINR(product.price)}</td>
                  <td>
                    <span className={statusClass}>{statusLabel}</span>
                  </td>
                  <td className="text-end">
                    <div className="row-actions">
                      <button type="button" className="row-action-link" onClick={() => onEdit(product)}>
                        Edit
                      </button>
                      <button type="button" className="row-action-link row-action-link--danger" onClick={() => onDelete(product.id)}>
                        Restock Now
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductTable;
