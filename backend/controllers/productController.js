const crypto = require('crypto');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const localProducts = [];

function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

function toNumber(value) {
  if (value === '' || value === null || value === undefined) {
    return Number.NaN;
  }

  return Number(value);
}

function normalizeProductPayload(body) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const price = toNumber(body.price);
  const quantity = toNumber(body.quantity);
  const minStock = toNumber(body.minStock);

  return { name, category, price, quantity, minStock };
}

function validateProductPayload(payload) {
  if (!payload.name || !payload.category) {
    return 'Name and category are required';
  }

  if ([payload.price, payload.quantity, payload.minStock].some((value) => Number.isNaN(value))) {
    return 'Price, quantity, and minStock must be valid numbers';
  }

  if (payload.price < 0 || payload.quantity < 0 || payload.minStock < 0) {
    return 'Price, quantity, and minStock cannot be negative';
  }

  return null;
}

function serializeProduct(product) {
  if (!product) {
    return null;
  }

  if (typeof product.toJSON === 'function') {
    return product.toJSON();
  }

  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    quantity: product.quantity,
    minStock: product.minStock,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

function sortByCreatedAtDesc(products) {
  return [...products].sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
}

async function fetchProducts() {
  if (isDatabaseReady()) {
    const products = await Product.find().sort({ createdAt: -1 });
    return products.map(serializeProduct);
  }

  return sortByCreatedAtDesc(localProducts).map(serializeProduct);
}

async function createProduct(req, res) {
  try {
    const payload = normalizeProductPayload(req.body);
    const validationError = validateProductPayload(payload);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    if (isDatabaseReady()) {
      const product = await Product.create(payload);
      return res.status(201).json(serializeProduct(product));
    }

    const now = new Date().toISOString();
    const product = {
      id: crypto.randomUUID(),
      ...payload,
      createdAt: now,
      updatedAt: now,
    };

    localProducts.unshift(product);
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create product' });
  }
}

async function getProducts(_req, res) {
  try {
    const products = await fetchProducts();
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch products' });
  }
}

async function getLowStockProducts(_req, res) {
  try {
    const products = await fetchProducts();
    const lowStockProducts = products.filter((product) => Number(product.quantity) <= Number(product.minStock));
    return res.json(lowStockProducts);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch low stock products' });
  }
}

async function updateProduct(req, res) {
  try {
    const payload = normalizeProductPayload(req.body);
    const validationError = validateProductPayload(payload);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    if (isDatabaseReady()) {
      const product = await Product.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      return res.json(serializeProduct(product));
    }

    const index = localProducts.findIndex((product) => product.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updated = {
      ...localProducts[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    localProducts[index] = updated;
    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update product' });
  }
}

async function deleteProduct(req, res) {
  try {
    if (isDatabaseReady()) {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      return res.json({ message: 'Product deleted successfully' });
    }

    const index = localProducts.findIndex((product) => product.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    localProducts.splice(index, 1);
    return res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete product' });
  }
}

module.exports = {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
};
