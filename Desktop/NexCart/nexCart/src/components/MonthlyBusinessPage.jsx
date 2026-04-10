import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import "../assets/styles.css";

const MonthlyBusinessPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ month: "", year: "" });
  const [data, setData] = useState(null);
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
      const response = await fetch(
        `http://localhost:9090/admin/business/monthly?month=${formData.month}&year=${formData.year}`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const result = await response.json();
        setData(result);
      } else {
        const errorMessage = await response.text();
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
    <div className="page-container">
      <AdminHeader showBackButton onBack={handleBack} />

      <main className="page-content">
        <div className="feature-card">
          <div className="feature-header">
            <h1>Monthly Business</h1>
            <p className="feature-subtitle">View revenue metrics for specific months</p>
          </div>

          {!data && !error && (
            <form onSubmit={handleSubmit} className="feature-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="month">Month</label>
                  <input
                    type="number"
                    id="month"
                    name="month"
                    placeholder="Enter month (1-12)"
                    value={formData.month}
                    onChange={handleInputChange}
                    min="1"
                    max="12"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="year">Year</label>
                  <input
                    type="number"
                    id="year"
                    name="year"
                    placeholder="Enter year (e.g., 2025)"
                    value={formData.year}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={handleBack}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {loading ? "Fetching..." : "Get Report"}
                </button>
              </div>
            </form>
          )}

          {error && (
            <div className="error-section">
              <div className="error-icon">⚠</div>
              <h2>Error</h2>
              <p>{error}</p>
              <div className="form-actions">
                <button className="btn-primary" onClick={() => setError(null)}>
                  Try Again
                </button>
                <button className="btn-secondary" onClick={handleBack}>
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}

          {data && (
            <div className="business-report">
              <div className="report-header">
                <h2>Monthly Business Report</h2>
                <p>Month: {formData.month} / Year: {formData.year}</p>
              </div>

              <div className="business-summary">
                <div className="summary-card">
                  <div className="summary-label">Total Business</div>
                  <div className="summary-value">₹{data.totalBusiness?.toFixed(2) || "0.00"}</div>
                </div>
              </div>

              <div className="category-sales">
                <h3>Category Sales</h3>
                {Object.keys(data.categorySales || {}).length > 0 ? (
                  <div className="sales-grid">
                    {Object.entries(data.categorySales).map(([category, amount]) => (
                      <div key={category} className="sales-item">
                        <span className="category-name">{category}</span>
                        <span className="category-amount">₹{amount?.toFixed(2) || "0.00"}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-data">No sales data available for this month.</p>
                )}
              </div>

              <div className="form-actions">
                <button className="btn-primary" onClick={() => setData(null)}>
                  Get Another Report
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

export default MonthlyBusinessPage;
