import { useEffect, useMemo, useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import AppShell from "../layouts/AppShell";
import { useInventory } from "../context/InventoryContext";

function InventoryPage() {
  const { products, lowStockProducts, loading, error, setError, stats, refreshInventory, addProduct, editProduct, removeProduct } =
    useInventory();
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [activeView, setActiveView] = useState("inventory");

  useEffect(() => {
    if (editingProduct) {
      const exists = products.some((item) => item.id === editingProduct.id);
      if (!exists) {
        setEditingProduct(null);
      }
    }
  }, [editingProduct, products]);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((product) => product.category))).sort((left, right) =>
      left.localeCompare(right)
    );
  }, [products]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        normalizedSearch.length === 0 ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch);
      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
      const matchesLowStock = !onlyLowStock || product.quantity <= product.minStock;

      return matchesSearch && matchesCategory && matchesLowStock;
    });
  }, [categoryFilter, onlyLowStock, products, searchTerm]);

  const highlightedProduct = visibleProducts[0] || products[0] || null;

  const resetForm = () => {
    setEditingProduct(null);
  };

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    setError("");

    try {
      if (editingProduct) {
        await editProduct(editingProduct.id, formData);
      } else {
        await addProduct(formData);
      }

      setEditingProduct(null);
      setActiveView("inventory");
    } catch (saveError) {
      const responseMessage = saveError.response?.data?.message;
      const details = saveError.response?.data?.details;
      setError(responseMessage || details?.join(", ") || "Unable to save product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this product? This cannot be undone.");

    if (!confirmed) {
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await removeProduct(id);
      if (editingProduct?.id === id) {
        setEditingProduct(null);
      }
    } catch (deleteError) {
      setError(deleteError.response?.data?.message || "Unable to delete product");
    } finally {
      setSubmitting(false);
    }
  };

  const dashboardStats = [
    {
      label: "Total SKU count",
      value: stats.products.toLocaleString(),
      accent: "stat-card--ink",
    },
    {
      label: "Low stock alerts",
      value: stats.lowStock.toLocaleString(),
      accent: "stat-card--amber",
    },
    {
      label: "Active inventory",
      value: stats.activeItems.toLocaleString(),
      accent: "stat-card--green",
    },
    {
      label: "Categories",
      value: stats.categories.toLocaleString(),
      accent: "stat-card--slate",
    },
  ];

  return (
    <AppShell
      pageTitle="Inventory List"
      searchValue={searchTerm}
      onSearchChange={setSearchTerm}
      searchPlaceholder="Search inventory..."
      onCreateAction={() => setActiveView("inventory")}
    >
      <section className="hero-row">
        <div>
          <p className="hero-label">Inventory Management</p>
          <h2 className="hero-title">Real-time oversight of enterprise stock levels.</h2>
          <p className="hero-copy">
            Add, edit, filter, and delete products while highlighting items that are approaching reorder point.
          </p>
        </div>

        <div className="hero-pills">
          <button
            type="button"
            className={`hero-pill ${onlyLowStock ? "is-selected" : ""}`}
            onClick={() => setOnlyLowStock((value) => !value)}
          >
            {onlyLowStock ? "Low stock enabled" : "Low stock filter"}
          </button>
          <button type="button" className="hero-pill hero-pill--dark" onClick={refreshInventory}>
            Export Data
          </button>
        </div>
      </section>

      <section className="stats-row">
        {dashboardStats.map((stat) => (
          <article key={stat.label} className={`stat-card ${stat.accent}`}>
            <div className="stat-label-upper">{stat.label}</div>
            <div className="stat-value-large">{stat.value}</div>
          </article>
        ))}
      </section>

      {error ? <div className="dashboard-alert">{error}</div> : null}

      <section className="toolbar-card">
        <div className="toolbar-filters">
          <div className="toolbar-input toolbar-input--search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search by product or SKU..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select className="toolbar-select" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            className="toolbar-select"
            value={onlyLowStock ? "low" : "all"}
            onChange={(event) => setOnlyLowStock(event.target.value === "low")}
          >
            <option value="all">All Status</option>
            <option value="low">Low Stock</option>
          </select>

          <button type="button" className="toolbar-link-button" onClick={() => setActiveView("inventory")}>Advanced</button>
          <button type="button" className="toolbar-export" onClick={refreshInventory}>Download</button>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-main-panel">
          {loading ? (
            <div className="loading-panel">
              <div className="spinner-border text-dark" role="status" aria-label="Loading products" />
              <p>Loading inventory...</p>
            </div>
          ) : (
            <ProductTable
              products={visibleProducts}
              onEdit={setEditingProduct}
              onDelete={handleDelete}
            />
          )}

          <div className="panel-summary">
            <span>Showing {visibleProducts.length} of {products.length} items</span>
            <div className="panel-pager">
              <button type="button">‹</button>
              <button type="button" className="is-active">1</button>
              <button type="button">2</button>
              <button type="button">3</button>
              <button type="button">›</button>
            </div>
          </div>
        </div>

        <aside className="dashboard-side-panel">
          <div className="side-card side-card--dark">
            <div className="side-card-title">Quick Actions</div>
            <div className="quick-action-grid">
              <button type="button" onClick={() => setEditingProduct(null)}>Add Stock</button>
              <button type="button" onClick={() => setOnlyLowStock(true)}>Restock</button>
              <button type="button" onClick={() => setActiveView("inventory")}>Edit Details</button>
              <button type="button" onClick={refreshInventory}>Log</button>
            </div>
          </div>

          <div className="side-card">
            <div className="side-card-title">Low Stock Alerts</div>
            <div className="alert-list">
              {lowStockProducts.length > 0 ? (
                lowStockProducts.slice(0, 4).map((product) => (
                  <div key={product.id} className="alert-item">
                    <strong>{product.name}</strong>
                    <span>{product.category}</span>
                    <span>{product.quantity} in stock · min {product.minStock}</span>
                  </div>
                ))
              ) : (
                <div className="empty-side-note">No low-stock alerts.</div>
              )}
            </div>
          </div>

          <div className="side-card side-card--featured">
            <div className="featured-kpi">94.8% Capacity</div>
            <p>Optimized storage configuration active.</p>
          </div>

          <ProductForm
            product={editingProduct}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            isSubmitting={submitting}
          />
        </aside>
      </section>
    </AppShell>
  );
}

export default InventoryPage;
