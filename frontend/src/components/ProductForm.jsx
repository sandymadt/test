import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  quantity: "",
  minStock: "",
};

function ProductForm({ product, onSubmit, onCancel, isSubmitting }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        category: product.category || "",
        price: product.price ?? "",
        quantity: product.quantity ?? "",
        minStock: product.minStock ?? "",
      });
      return;
    }

    setForm(emptyForm);
  }, [product]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
      minStock: Number(form.minStock),
    });
  };

  return (
    <div className="side-card side-card--form">
      <div className="side-card-title">{product ? "Edit Details" : "Create Product"}</div>
      <div className="side-card-copy">Keep inventory current with a quick edit form.</div>

      <form className="row g-3 form-stack" onSubmit={handleSubmit}>
          <div className="col-12">
            <label className="form-label">Product name</label>
            <input
              type="text"
              className="form-control form-control-lg"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Example: Wireless Mouse"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Category</label>
            <input
              type="text"
              className="form-control"
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Electronics"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Price</label>
            <input
              type="number"
              min="0"
              step="0.01"
              className="form-control"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Quantity</label>
            <input
              type="number"
              min="0"
              step="1"
              className="form-control"
              name="quantity"
              value={form.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Minimum stock</label>
            <input
              type="number"
              min="0"
              step="1"
              className="form-control"
              name="minStock"
              value={form.minStock}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 d-flex flex-wrap gap-2 pt-2">
            <button type="submit" className="btn btn-dark px-4" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : product ? "Update product" : "Add product"}
            </button>
            {product ? (
              <button type="button" className="btn btn-outline-secondary px-4" onClick={onCancel}>
                Cancel edit
              </button>
            ) : null}
          </div>
      </form>
    </div>
  );
}

export default ProductForm;
