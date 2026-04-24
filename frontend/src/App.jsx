import React, { useState } from 'react';
import { useProducts } from './context/ProductContext';
import ProductCard from './components/ProductCard';
import ProductForm from './components/ProductForm';
import { Plus, Search, RefreshCw, AlertCircle, ShoppingBag } from 'lucide-react';
import { Toaster } from 'react-hot-toast';

function App() {
  const { 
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
  } = useProducts();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data) => {
    let success;
    if (editingProduct) {
      success = await editProduct(editingProduct.id, data);
    } else {
      success = await addProduct(data);
    }
    if (success) setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      <Toaster position="top-right" />
      
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '0.75rem' }}>
              <ShoppingBag color="white" size={28} />
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Nexus<span style={{ color: 'var(--primary)' }}>Stock</span></h1>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>Real-time inventory management system</p>
        </div>
        
        <button className="btn btn-primary" onClick={handleOpenAddModal}>
          <Plus size={20} />
          Add Product
        </button>
      </header>

      <div className="stats-container">
        <div className="glass-panel stat-card">
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>Total Inventory</span>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="glass-panel stat-card">
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>Active Pages</span>
          <div className="stat-value">{stats.pages}</div>
        </div>
      </div>

      <div className="search-bar">
        <div className="glass-panel" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
          <Search size={20} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search products by name, category or description..." 
            className="form-control" 
            style={{ border: 'none', background: 'transparent' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="btn btn-outline" onClick={() => fetchProducts(stats.currentPage, searchQuery)}>
          <RefreshCw size={20} className={loading ? 'spin' : ''} />
          Refresh
        </button>
      </div>

      {loading && products.length === 0 ? (
        <div className="loader">
          <div className="spinner"></div>
        </div>
      ) : error ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', border: '1px dashed var(--danger)' }}>
          <AlertCircle size={48} color="var(--danger)" style={{ marginBottom: '1rem' }} />
          <h3>Connection Error</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>{error}</p>
          <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => fetchProducts(1, '')}>
            Try Again
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="glass-panel empty-state">
          <ShoppingBag size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
          <h3>No products found</h3>
          <p style={{ marginTop: '0.5rem' }}>Try adjusting your search or add a new product to get started.</p>
        </div>
      ) : (
        <>
          <div className="product-grid">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onEdit={handleOpenEditModal}
                onDelete={removeProduct}
              />
            ))}
          </div>

          {stats.pages > 1 && (
            <div className="pagination">
              {[...Array(stats.pages)].map((_, i) => (
                <button 
                  key={i + 1} 
                  className={`page-item ${stats.currentPage === i + 1 ? 'active' : ''}`}
                  onClick={() => fetchProducts(i + 1, searchQuery)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {isModalOpen && (
        <ProductForm 
          product={editingProduct} 
          onSubmit={handleSubmit} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
      
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default App;
