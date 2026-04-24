import React, { createContext, useState, useEffect, useContext } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/apiService';
import toast from 'react-hot-toast';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ total: 0, pages: 1, currentPage: 1 });
  const [searchQuery, setSearchQuery] = useState('');

  const fetchProducts = async (page = 1, search = '') => {
    setLoading(true);
    try {
      const response = await getProducts({ page, search, limit: 6 });
      setProducts(response.data.products);
      setStats({
        total: response.data.total,
        pages: response.data.pages,
        currentPage: response.data.page
      });
      setError(null);
    } catch (err) {
      const message = err.response?.data?.error || err.message || 'Failed to fetch products';
      setError(message);
      toast.error(`Error: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(1, searchQuery);
  }, [searchQuery]);

  const addProduct = async (productData) => {
    try {
      await createProduct(productData);
      await fetchProducts(stats.currentPage, searchQuery);
      toast.success('Product added successfully!');
      return true;
    } catch (err) {
      toast.error('Failed to add product');
      return false;
    }
  };

  const editProduct = async (id, productData) => {
    try {
      await updateProduct(id, productData);
      await fetchProducts(stats.currentPage, searchQuery);
      toast.success('Product updated successfully!');
      return true;
    } catch (err) {
      toast.error('Failed to update product');
      return false;
    }
  };

  const removeProduct = async (id) => {
    try {
      await deleteProduct(id);
      await fetchProducts(stats.currentPage, searchQuery);
      toast.success('Product removed!');
      return true;
    } catch (err) {
      toast.error('Failed to delete product');
      return false;
    }
  };

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      error,
      stats,
      searchQuery,
      setSearchQuery,
      fetchProducts,
      addProduct,
      editProduct,
      removeProduct
    }}>
      {children}
    </ProductContext.Provider>
  );
};
