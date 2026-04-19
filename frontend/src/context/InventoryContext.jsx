import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createProduct, deleteProduct, fetchProducts, updateProduct } from '../services/productService';

const InventoryContext = createContext(null);
const STORAGE_KEY = 'inventory-management-cache';

const demoProducts = [
  {
    id: 'demo-1',
    name: 'Wireless Scanner',
    category: 'Hardware',
    price: 189.99,
    quantity: 4,
    minStock: 6,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'demo-2',
    name: 'Packing Tape',
    category: 'Supplies',
    price: 3.49,
    quantity: 45,
    minStock: 15,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'demo-3',
    name: 'Receipt Paper',
    category: 'Supplies',
    price: 24.5,
    quantity: 8,
    minStock: 10,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

function readLocalProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function sortProducts(products) {
  return [...products].sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
}

function createFallbackId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `local-${Date.now()}`;
}

export function InventoryProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dataSource, setDataSource] = useState('api');

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      setLoading(true);
      setError('');

      try {
        const remoteProducts = await fetchProducts();
        if (!active) {
          return;
        }

        const normalized = sortProducts(remoteProducts);
        setProducts(normalized);
        setDataSource('api');
        saveLocalProducts(normalized);
      } catch (loadError) {
        if (!active) {
          return;
        }

        const cachedProducts = readLocalProducts();
        const fallbackProducts = cachedProducts.length > 0 ? cachedProducts : demoProducts;
        setProducts(sortProducts(fallbackProducts));
        setDataSource('local');
        setError(loadError.message || 'Using local data fallback');
        saveLocalProducts(fallbackProducts);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    bootstrap();

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category).filter(Boolean))].sort((left, right) =>
      left.localeCompare(right)
    );
  }, [products]);

  const lowStockProducts = useMemo(() => {
    return products.filter((product) => Number(product.quantity) <= Number(product.minStock));
  }, [products]);

  async function addProduct(payload) {
    try {
      const createdProduct = await createProduct(payload);
      setProducts((currentProducts) => {
        const nextProducts = sortProducts([createdProduct, ...currentProducts]);
        saveLocalProducts(nextProducts);
        return nextProducts;
      });
      setError('');
      setDataSource('api');
      return createdProduct;
    } catch (createError) {
      const fallbackProduct = {
        id: createFallbackId(),
        ...payload,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setProducts((currentProducts) => {
        const nextProducts = sortProducts([fallbackProduct, ...currentProducts]);
        saveLocalProducts(nextProducts);
        return nextProducts;
      });
      setDataSource('local');
      setError(createError.message);
      return fallbackProduct;
    }
  }

  async function editProduct(id, payload) {
    try {
      const updatedProduct = await updateProduct(id, payload);
      setProducts((currentProducts) => {
        const nextProducts = sortProducts(
          currentProducts.map((product) => (product.id === id ? updatedProduct : product))
        );
        saveLocalProducts(nextProducts);
        return nextProducts;
      });
      setError('');
      setDataSource('api');
      return updatedProduct;
    } catch (updateError) {
      setProducts((currentProducts) => {
        const nextProducts = sortProducts(
          currentProducts.map((product) =>
            product.id === id
              ? {
                  ...product,
                  ...payload,
                  updatedAt: new Date().toISOString(),
                }
              : product
          )
        );
        saveLocalProducts(nextProducts);
        return nextProducts;
      });
      setDataSource('local');
      setError(updateError.message);
      return null;
    }
  }

  async function removeProduct(id) {
    try {
      await deleteProduct(id);
      setProducts((currentProducts) => {
        const nextProducts = currentProducts.filter((product) => product.id !== id);
        saveLocalProducts(nextProducts);
        return nextProducts;
      });
      setError('');
      setDataSource('api');
    } catch (deleteError) {
      setProducts((currentProducts) => {
        const nextProducts = currentProducts.filter((product) => product.id !== id);
        saveLocalProducts(nextProducts);
        return nextProducts;
      });
      setDataSource('local');
      setError(deleteError.message);
    }
  }

  function refreshMessage(message = '') {
    setError(message);
  }

  const value = {
    products,
    loading,
    error,
    dataSource,
    categories,
    lowStockProducts,
    addProduct,
    editProduct,
    removeProduct,
    refreshMessage,
    setProducts,
    setLoading,
  };

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const context = useContext(InventoryContext);

  if (!context) {
    throw new Error('useInventory must be used inside InventoryProvider');
  }

  return context;
}
