import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getProducts = async () => {
  const { data } = await api.get("/api/products");
  return data;
};

export const getLowStockProducts = async () => {
  const { data } = await api.get("/api/products/low-stock");
  return data;
};

export const createProduct = async (product) => {
  const { data } = await api.post("/api/products", product);
  return data;
};

export const updateProduct = async (id, product) => {
  const { data } = await api.put(`/api/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await api.delete(`/api/products/${id}`);
  return data;
};
