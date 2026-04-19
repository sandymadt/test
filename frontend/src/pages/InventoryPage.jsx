import { useMemo, useState } from 'react';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import { useInventory } from '../context/InventoryContext';

export default function InventoryPage() {
  const { products, loading, error, categories, addProduct, editProduct, removeProduct, refreshMessage } = useInventory();
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
      return matchesName && matchesCategory;
    });
  }, [products, searchTerm, categoryFilter]);

  async function handleSubmit(payload) {
    if (editingProduct) {
      await editProduct(editingProduct.id, payload);
      setEditingProduct(null);
      refreshMessage('');
      return;
    }

    await addProduct(payload);
    refreshMessage('');
  }

  function handleEdit(product) {
    setEditingProduct(product);
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Delete this product?');
    if (!confirmed) {
      return;
    }

    await removeProduct(id);
    if (editingProduct?.id === id) {
      setEditingProduct(null);
    }
  }

  function handleCancelEdit() {
    setEditingProduct(null);
  }

  return (
    <div className="page-stack">
      <div className="hero-card">
        <div>
          <h2>Manage products</h2>
        </div>
        <div className="search-grid">
          <label className="field field-inline">
            <span>Search</span>
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products"
            />
          </label>
          <label className="field field-inline">
            <span>Category</span>
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
              <option value="All">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {error ? <div className="alert-box alert-warning">{error}</div> : null}

      <div className="two-column-grid">
        <ProductForm
          onSubmit={handleSubmit}
          editingProduct={editingProduct}
          onCancel={handleCancelEdit}
        />
        <div className="stacked-panels">
          <div className="summary-card">
            <div className="summary-value">{filteredProducts.length}</div>
            <div className="summary-label">Filtered products</div>
          </div>
          <ProductTable products={filteredProducts} onEdit={handleEdit} onDelete={handleDelete} loading={loading} />
        </div>
      </div>
    </div>
  );
}
