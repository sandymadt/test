import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/products',
  timeout: 10000,
});

function getErrorMessage(error, fallbackMessage) {
  return error?.response?.data?.message || error?.message || fallbackMessage;
}

export async function fetchProducts() {
  try {
    const { data } = await api.get('/');
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to load products'));
  }
}

export async function fetchLowStockProducts() {
  try {
    const { data } = await api.get('/low-stock');
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to load low stock products'));
  }
}

export async function createProduct(product) {
  try {
    const { data } = await api.post('/', product);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to create product'));
  }
}

export async function updateProduct(id, product) {
  try {
    const { data } = await api.put(`/${id}`, product);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to update product'));
  }
}

export async function deleteProduct(id) {
  try {
    const { data } = await api.delete(`/${id}`);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to delete product'));
  }
}
