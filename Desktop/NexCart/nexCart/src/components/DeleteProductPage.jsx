import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import "../assets/styles.css";

const DeleteProductPage = () => {
  const navigate = useNavigate();
  const [productId, setProductId] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const apiResponse = await fetch("http://localhost:9090/admin/products/delete", {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId: parseInt(productId, 10) }),
      });

      if (apiResponse.ok) {
        setResponse({ message: "Product deleted successfully!" });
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
            <h1>Delete Product</h1>
            <p className="feature-subtitle">Remove products from inventory system</p>
          </div>

          {!response ? (
            <form onSubmit={handleSubmit} className="feature-form">
              <div className="form-group">
                <label htmlFor="productId">Product ID</label>
                <input
                  type="number"
                  id="productId"
                  placeholder="Enter Product ID to delete"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  required
                />
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={handleBack}>
                  Cancel
                </button>
                <button type="submit" className="btn-danger" disabled={loading}>
                  {loading ? "Deleting..." : "Delete Product"}
                </button>
              </div>
            </form>
          ) : (
            <div className="success-section">
              <div className="success-icon">✓</div>
              <h2>Product Deleted Successfully!</h2>
              <p>Product ID {productId} has been removed from the inventory.</p>
              <div className="form-actions">
                <button className="btn-primary" onClick={() => {
                  setResponse(null);
                  setProductId("");
                }}>
                  Delete Another Product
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

export default DeleteProductPage;
