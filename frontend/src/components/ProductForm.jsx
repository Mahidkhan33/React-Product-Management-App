import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const ProductForm = ({ product, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    description: '',
    stock: '',
    image: ''
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        stock: product.stock,
        image: product.image || ''
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || formData.price <= 0) {
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel modal-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button className="btn btn-outline" onClick={onClose} style={{ padding: '0.4rem' }}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Product Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-control" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Category</label>
              <input 
                type="text" 
                name="category" 
                className="form-control" 
                value={formData.category} 
                onChange={handleChange} 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Price ($)</label>
              <input 
                type="number" 
                name="price" 
                className="form-control" 
                value={formData.price} 
                onChange={handleChange} 
                step="0.01"
                required 
              />
            </div>
          </div>
          
          <div className="input-group">
            <label className="input-label">Stock Quantity</label>
            <input 
              type="number" 
              name="stock" 
              className="form-control" 
              value={formData.stock} 
              onChange={handleChange} 
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">Image URL</label>
            <input 
              type="text" 
              name="image" 
              className="form-control" 
              value={formData.image} 
              onChange={handleChange} 
              placeholder="https://example.com/image.jpg"
            />
          </div>
          
          <div className="input-group">
            <label className="input-label">Description</label>
            <textarea 
              name="description" 
              className="form-control" 
              rows="3" 
              value={formData.description} 
              onChange={handleChange} 
            ></textarea>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
              <Save size={18} />
              {product ? 'Update Product' : 'Save Product'}
            </button>
            <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
