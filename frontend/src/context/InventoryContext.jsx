import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  createProduct,
  deleteProduct,
  getLowStockProducts,
  getProducts,
  updateProduct,
} from "../services/productService";

const InventoryContext = createContext(null);

function getApiErrorMessage(error, fallbackMessage) {
  return error?.response?.data?.message || fallbackMessage;
}

export function InventoryProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refreshInventory = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [productData, lowStockData] = await Promise.all([getProducts(), getLowStockProducts()]);
      setProducts(productData);
      setLowStockProducts(lowStockData);
    } catch (loadError) {
      setError(getApiErrorMessage(loadError, "Unable to load products"));
      throw loadError;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshInventory().catch(() => {
      // Error state is already handled in refreshInventory.
    });
  }, [refreshInventory]);

  const addProduct = useCallback(
    async (payload) => {
      setError("");
      await createProduct(payload);
      await refreshInventory();
    },
    [refreshInventory]
  );

  const editProduct = useCallback(
    async (id, payload) => {
      setError("");
      await updateProduct(id, payload);
      await refreshInventory();
    },
    [refreshInventory]
  );

  const removeProduct = useCallback(
    async (id) => {
      setError("");
      await deleteProduct(id);
      await refreshInventory();
    },
    [refreshInventory]
  );

  const stats = useMemo(() => {
    const activeItems = products.filter((product) => product.quantity > product.minStock).length;

    return {
      products: products.length,
      lowStock: lowStockProducts.length,
      categories: new Set(products.map((product) => product.category.toLowerCase())).size,
      activeItems,
      totalValue: products.reduce((sum, product) => sum + Number(product.price) * Number(product.quantity), 0),
      outOfStock: products.filter((product) => product.quantity === 0).length,
    };
  }, [lowStockProducts.length, products]);

  const contextValue = useMemo(
    () => ({
      products,
      lowStockProducts,
      loading,
      error,
      stats,
      refreshInventory,
      addProduct,
      editProduct,
      removeProduct,
      setError,
    }),
    [addProduct, editProduct, error, loading, lowStockProducts, products, refreshInventory, removeProduct, stats]
  );

  return <InventoryContext.Provider value={contextValue}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const context = useContext(InventoryContext);

  if (!context) {
    throw new Error("useInventory must be used within InventoryProvider");
  }

  return context;
}
