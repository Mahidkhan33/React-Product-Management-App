import React from 'react';
import { Edit3, Trash2, Package, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      layout
      className="glass-panel product-card"
    >
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-category">{product.category}</div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', minHeight: '3rem' }}>
        {product.description}
      </p>
      
      <div className="product-price">
        <DollarSign size={20} style={{ verticalAlign: 'middle', marginRight: '2px' }} />
        {product.price.toFixed(2)}
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        <Package size={16} />
        {product.stock} in stock
      </div>
      
      <div className="product-actions">
        <button 
          className="btn btn-outline" 
          onClick={() => onEdit(product)}
          title="Edit Product"
        >
          <Edit3 size={18} />
          Edit
        </button>
        <button 
          className="btn btn-danger" 
          onClick={() => onDelete(product.id)}
          title="Delete Product"
        >
          <Trash2 size={18} />
          Delete
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
