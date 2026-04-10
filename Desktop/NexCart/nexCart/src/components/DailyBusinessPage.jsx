import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./AdminHeader";
import "../assets/styles.css";

const DailyBusinessPage = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `http://localhost:9090/admin/business/daily?date=${date}`,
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
            <h1>Daily Business</h1>
            <p className="feature-subtitle">Track daily revenue and transactions</p>
          </div>

          {!data && !error && (
            <form onSubmit={handleSubmit} className="feature-form">
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="text"
                  id="date"
                  placeholder="Enter date (YYYY-MM-DD)"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
                <small>Example: 2025-12-31</small>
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
                <h2>Daily Business Report</h2>
                <p>Date: {date}</p>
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
                  <p className="no-data">No sales data available for this date.</p>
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

export default DailyBusinessPage;
