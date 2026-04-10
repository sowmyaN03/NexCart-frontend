import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import "../assets/styles.css";

const AddProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    imageUrl: "",
  });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const processedData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock, 10),
        categoryId: parseInt(formData.categoryId, 10),
      };

      const apiResponse = await fetch("http://localhost:9090/admin/products/add", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(processedData),
      });

      if (apiResponse.ok) {
        const data = await apiResponse.json();
        setResponse({ product: data, imageUrl: formData.imageUrl });
      } else {
        const errorMessage = await apiResponse.text();
        setError(`Error: ${errorMessage}`);
      }
    } catch (err) {
      setError("Error: Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate("/admin/dashboard");
  };

  return (
    <div className="page-container admin-product-form-page">
      <AdminHeader showBackButton onBack={handleBack} />

      <main className="page-content">
        <div className="feature-card">
          <div className="feature-header">
            <h1>Add Product</h1>
            <p className="feature-subtitle">Create and manage new product listings</p>
          </div>

          {!response ? (
            <form onSubmit={handleSubmit} className="feature-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Product Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter product name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="price">Price (₹)</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    placeholder="Enter price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    step="0.01"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="stock">Stock Quantity</label>
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    placeholder="Enter stock quantity"
                    value={formData.stock}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="categoryId">Category ID</label>
                  <input
                    type="number"
                    id="categoryId"
                    name="categoryId"
                    placeholder="Enter category ID"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="imageUrl">Image URL</label>
                <input
                  type="text"
                  id="imageUrl"
                  name="imageUrl"
                  placeholder="Enter image URL"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Enter product description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                ></textarea>
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={handleBack}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Adding..." : "Add Product"}
                </button>
              </div>
            </form>
          ) : (
            <div className="success-section">
              <div className="success-icon">✓</div>
              <h2>Product Added Successfully!</h2>
              <div className="product-preview">
                {response.imageUrl && (
                  <img src={response.imageUrl} alt={response.product?.name} className="product-image" />
                )}
                <div className="product-info">
                  <p><strong>Name:</strong> {response.product?.name}</p>
                  <p><strong>Price:</strong> ₹{response.product?.price}</p>
                  <p><strong>Stock:</strong> {response.product?.stock}</p>
                  <p><strong>Category:</strong> {response.product?.category?.categoryName}</p>
                </div>
              </div>
              <div className="form-actions">
                <button className="btn-primary" onClick={() => setResponse(null)}>
                  Add Another Product
                </button>
                <button className="btn-secondary" onClick={handleBack}>
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AddProductPage;
