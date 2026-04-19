import { useEffect, useState } from 'react';

const emptyForm = {
  name: '',
  category: '',
  price: '',
  quantity: '',
  minStock: '',
};

export default function ProductForm({ onSubmit, editingProduct, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name ?? '',
        category: editingProduct.category ?? '',
        price: editingProduct.price ?? '',
        quantity: editingProduct.quantity ?? '',
        minStock: editingProduct.minStock ?? '',
      });
    } else {
      setFormData(emptyForm);
    }
    setFormError('');
  }, [editingProduct]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.name.trim() || !formData.category.trim()) {
      setFormError('Name and category are required.');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      minStock: Number(formData.minStock),
    };

    if ([payload.price, payload.quantity, payload.minStock].some((value) => Number.isNaN(value))) {
      setFormError('Price, quantity, and min stock must be valid numbers.');
      return;
    }

    await onSubmit(payload);
    setFormData(emptyForm);
    setFormError('');
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <div>
          <p className="panel-kicker">Product management</p>
          <h2>{editingProduct ? 'Edit product' : 'Add product'}</h2>
        </div>
        {editingProduct ? (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel edit
          </button>
        ) : null}
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Scanner Pro" />
        </label>
        <label className="field">
          <span>Category</span>
          <input name="category" value={formData.category} onChange={handleChange} placeholder="Hardware" />
        </label>
        <label className="field">
          <span>Price</span>
          <input name="price" type="number" min="0" step="0.01" value={formData.price} onChange={handleChange} placeholder="149.99" />
        </label>
        <label className="field">
          <span>Quantity</span>
          <input name="quantity" type="number" min="0" step="1" value={formData.quantity} onChange={handleChange} placeholder="25" />
        </label>
        <label className="field">
          <span>Min stock</span>
          <input name="minStock" type="number" min="0" step="1" value={formData.minStock} onChange={handleChange} placeholder="10" />
        </label>
      </div>

      {formError ? <div className="alert-box">{formError}</div> : null}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingProduct ? 'Update product' : 'Add product'}
        </button>
      </div>
    </form>
  );
}
