import React, { useState, useEffect } from 'react';
import { API_CONFIG, apiCall } from '../config/apiConfig';
import './ProductManagement.css';

const ProductManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '1',
    imageUrl: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = API_CONFIG.BASE_URL;

  useEffect(() => {
    // Debug: check token before fetching
    const token = localStorage.getItem('token');
    console.debug('ProductManagement - token check: exists=', !!token, 'length=', token?.length);
    
    fetchProducts();
  }, []);

const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Debug token before request
      const token = localStorage.getItem('token');
      console.debug('ProductManagement.fetchProducts - token:', token ? `exists (${token.length} chars)` : 'MISSING');
      
      // all calls go through apiCall helper to ensure base url, headers and error handling
      const data = await apiCall(API_CONFIG.ENDPOINTS.GET_PRODUCTS);
      const productArray = data.products || data.data || data;
      setProducts(Array.isArray(productArray) ? productArray : []);
      console.debug('ProductManagement - fetched', (Array.isArray(productArray) ? productArray.length : 0), 'products');
    } catch (error) {
      const token = localStorage.getItem('token');
      console.error('Could not fetch products. Token exists:', !!token, 'Error:', error);
      
      if (error.message && error.message.includes('401')) {
        setError('Authentication required. Please log in again.');
      } else if (error.message && error.message.includes('403')) {
        setError('Admin access required to view products. Token: ' + (token ? 'YES' : 'NO'));
      } else {
        setError('Failed to load products. Please try again.');
      }
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.name || !formData.price || !formData.stock) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // using apiCall helper for consistency and automatic token header
      await apiCall(API_CONFIG.ENDPOINTS.ADD_PRODUCT, {
        method: 'POST',
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock),
          categoryId: parseInt(formData.categoryId),
          imageUrl: formData.imageUrl,
        }),
      });

      setSuccess('Product added successfully!');
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        categoryId: '1',
        imageUrl: '',
      });
      setShowForm(false);
      fetchProducts();
    } catch (error) {
      setError(error.message || 'Error adding product');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
          try {
          await apiCall(API_CONFIG.ENDPOINTS.DELETE_PRODUCT, {
            method: 'DELETE',
            body: JSON.stringify({ productId }),
          });
          setSuccess('Product deleted successfully!');
          fetchProducts();
        } catch (err) {
          setError(err.message || 'Failed to delete product');
        }
      } catch (error) {
        setError('Error deleting product: ' + error.message);
      }
    }
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setShowDetailModal(true);
  };

  const handleCloseDetailModal = () => {
    setShowDetailModal(false);
    setSelectedProduct(null);
  };

  return (
    <div className="product-management">
      <div className="product-header">
        <h2>Product Management</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? '❌ Cancel' : '➕ Add New Product'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <div className="add-product-form">
          <h3>Add New Product</h3>
          <form onSubmit={handleAddProduct}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Product Name *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="price">Price *</label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Enter price"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="stock">Stock Quantity *</label>
                <input
                  id="stock"
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  placeholder="Enter stock quantity"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="categoryId">Category ID</label>
                <input
                  id="categoryId"
                  type="number"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter product description"
                rows="4"
              />
            </div>

            <div className="form-group">
              <label htmlFor="imageUrl">Image URL</label>
              <input
                id="imageUrl"
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleInputChange}
                placeholder="Enter image URL"
              />
            </div>

            <button type="submit" className="submit-btn">Save Product</button>
          </form>
        </div>
      )}

      <div className="products-list">
        <h3>Existing Products ({products.length})</h3>
        {loading ? (
          <p className="loading">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="no-data">No products found</p>
        ) : (
          <div className="products-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Description</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.productId || product.id}>
                    <td>{product.productId || product.id}</td>
                    <td>{product.name}</td>
                    <td>${parseFloat(product.price).toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td className="description-cell">{product.description}</td>
                    <td>
                      <button
                        className="view-btn"
                        onClick={() => handleViewProduct(product)}
                      >
                        👁️ View
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteProduct(product.productId || product.id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {showDetailModal && selectedProduct && (
        <div className="modal-overlay">
          <div className="modal-content product-detail-modal">
            <button className="modal-close-btn" onClick={handleCloseDetailModal}>✕</button>
            <h2>Product Details</h2>
            <div className="product-detail-fields">
              <div className="detail-field">
                <label>Name:</label>
                <p>{selectedProduct.name}</p>
              </div>
              <div className="detail-field">
                <label>Description:</label>
                <p>{selectedProduct.description || 'N/A'}</p>
              </div>
              <div className="detail-field">
                <label>Price:</label>
                <p>${parseFloat(selectedProduct.price).toFixed(2)}</p>
              </div>
              <div className="detail-field">
                <label>Stock:</label>
                <p>{selectedProduct.stock}</p>
              </div>
              <div className="detail-field">
                <label>Category:</label>
                <p>{selectedProduct.categoryId || 'N/A'}</p>
              </div>
              {selectedProduct.imageUrl && (
                <div className="detail-field">
                  <label>Image:</label>
                  <img src={selectedProduct.imageUrl} alt={selectedProduct.name} className="product-detail-image" />
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button className="close-btn" onClick={handleCloseDetailModal}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
