import { formatCurrency } from '../utils/currency';

export default function ProductTable({ products, onEdit, onDelete, loading, showActions = true }) {
  if (loading) {
    return <div className="panel-empty">Loading products...</div>;
  }

  if (!products.length) {
    return <div className="panel-empty">No products match your search or filter.</div>;
  }

  return (
    <div className="table-card">
      <div className="table-header">
        <div>
          <p className="panel-kicker">Inventory list</p>
          <h2>All products</h2>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Min stock</th>
              <th>Status</th>
              {showActions ? <th className="align-right">Actions</th> : null}
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const lowStock = Number(product.quantity) <= Number(product.minStock);

              return (
                <tr key={product.id} className={lowStock ? 'row-low-stock' : ''}>
                  <td>
                    <div className="product-cell">
                      <div className="product-avatar">{product.name.slice(0, 2).toUpperCase()}</div>
                      <div>
                        <div className="product-name">{product.name}</div>
                        <div className="product-meta">ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>{product.category}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td className={lowStock ? 'low-stock-text' : ''}>{product.quantity}</td>
                  <td>{product.minStock}</td>
                  <td>
                    <span className={`status-badge ${lowStock ? 'status-warning' : 'status-ok'}`}>
                      {lowStock ? 'Low stock' : 'Healthy'}
                    </span>
                  </td>
                  {showActions ? (
                    <td>
                      <div className="row-actions align-right">
                        <button type="button" className="link-button" onClick={() => onEdit(product)}>
                          Edit
                        </button>
                        <button type="button" className="link-button danger" onClick={() => onDelete(product.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
