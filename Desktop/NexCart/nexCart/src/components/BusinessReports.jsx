import React, { useState } from 'react';
import { API_CONFIG, apiCall } from '../config/apiConfig';
import './BusinessReports.css';

const BusinessReports = () => {
  // helper imported later (ensure import at top)
  const [activeReport, setActiveReport] = useState('overall');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    date: new Date().toISOString().split('T')[0],
  });

  const API_BASE_URL = API_CONFIG.BASE_URL;

  const handleReportTypeChange = (type) => {
    setActiveReport(type);
    setReportData(null);
    setError('');
  };

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    setReportData(null);

    try {
      // build endpoint path from config
      let endpoint = '';
      if (activeReport === 'overall') {
        endpoint = API_CONFIG.ENDPOINTS.BUSINESS_OVERALL;
      } else if (activeReport === 'daily') {
        endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_DAILY}?date=${filters.date}`;
      } else if (activeReport === 'monthly') {
        endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_MONTHLY}?month=${filters.month}&year=${filters.year}`;
      } else if (activeReport === 'yearly') {
        endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_YEARLY}?year=${filters.year}`;
      }

      const data = await apiCall(endpoint);
      setReportData(data);
    } catch (error) {
      if (error.message && error.message.includes('403')) {
        setError('Admin access required to view reports.');
      } else if (error.message && error.message.includes('401')) {
        setError('Authentication required. Please log in again.');
      } else {
        setError('Error fetching report: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value,
    });
  };

  const renderReportContent = () => {
    if (!reportData) return null;

    return (
      <div className="report-content">
        <div className="report-summary">
          <div className="summary-card">
            <h4>Total Revenue</h4>
            <p className="value">${reportData.totalRevenue?.toFixed(2) || '0.00'}</p>
          </div>
          <div className="summary-card">
            <h4>Total Orders</h4>
            <p className="value">{reportData.totalOrders || 0}</p>
          </div>
          <div className="summary-card">
            <h4>Total Items Sold</h4>
            <p className="value">{reportData.totalItemsSold || 0}</p>
          </div>
          <div className="summary-card">
            <h4>Average Order Value</h4>
            <p className="value">${reportData.averageOrderValue?.toFixed(2) || '0.00'}</p>
          </div>
        </div>

        {reportData.topProducts && reportData.topProducts.length > 0 && (
          <div className="report-section">
            <h3>Top Selling Products</h3>
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Quantity Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {reportData.topProducts.map((product, index) => (
                  <tr key={index}>
                    <td>{product.productName}</td>
                    <td>{product.quantitySold}</td>
                    <td>${product.revenue?.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportData.orderDetails && reportData.orderDetails.length > 0 && (
          <div className="report-section">
            <h3>Order Details</h3>
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {reportData.orderDetails.slice(0, 10).map((order, index) => (
                  <tr key={index}>
                    <td>{order.orderId}</td>
                    <td>{order.customerName}</td>
                    <td>${order.amount?.toFixed(2)}</td>
                    <td>{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="report-section">
          <h3>Additional Details</h3>
          <div className="details-grid">
            {Object.entries(reportData).map(([key, value]) => {
              if (
                key !== 'topProducts' &&
                key !== 'orderDetails' &&
                !['totalRevenue', 'totalOrders', 'totalItemsSold', 'averageOrderValue'].includes(key)
              ) {
                return (
                  <div key={key} className="detail-item">
                    <span className="detail-label">{formatLabel(key)}:</span>
                    <span className="detail-value">{formatValue(value)}</span>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      </div>
    );
  };

  const formatLabel = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  const formatValue = (value) => {
    if (typeof value === 'number' && value > 100 && !Number.isInteger(value)) {
      return value.toFixed(2);
    }
    return String(value);
  };

  return (
    <div className="business-reports">
      <div className="reports-header">
        <h2>Business Reports</h2>
      </div>

      <div className="report-tabs">
        <button
          className={`tab-btn ${activeReport === 'overall' ? 'active' : ''}`}
          onClick={() => handleReportTypeChange('overall')}
        >
          Overall
        </button>
        <button
          className={`tab-btn ${activeReport === 'daily' ? 'active' : ''}`}
          onClick={() => handleReportTypeChange('daily')}
        >
          Daily
        </button>
        <button
          className={`tab-btn ${activeReport === 'monthly' ? 'active' : ''}`}
          onClick={() => handleReportTypeChange('monthly')}
        >
          Monthly
        </button>
        <button
          className={`tab-btn ${activeReport === 'yearly' ? 'active' : ''}`}
          onClick={() => handleReportTypeChange('yearly')}
        >
          Yearly
        </button>
      </div>

      <div className="report-filters">
        {activeReport === 'daily' && (
          <div className="filter-group">
            <label htmlFor="date">Select Date</label>
            <input
              id="date"
              type="date"
              name="date"
              value={filters.date}
              onChange={handleFilterChange}
            />
          </div>
        )}

        {activeReport === 'monthly' && (
          <>
            <div className="filter-group">
              <label htmlFor="month">Select Month</label>
              <select name="month" id="month" value={filters.month} onChange={handleFilterChange}>
                {[...Array(12)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(2000, i).toLocaleString('default', { month: 'long' })}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="year">Select Year</label>
              <input
                id="year"
                type="number"
                name="year"
                value={filters.year}
                onChange={handleFilterChange}
              />
            </div>
          </>
        )}

        {activeReport === 'yearly' && (
          <div className="filter-group">
            <label htmlFor="yearOnly">Select Year</label>
            <input
              id="yearOnly"
              type="number"
              name="year"
              value={filters.year}
              onChange={handleFilterChange}
            />
          </div>
        )}

        <button className="generate-btn" onClick={fetchReport}>
          {loading ? 'Generating...' : '📊 Generate Report'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="report-result">
        {loading && <p className="loading">Loading report...</p>}
        {reportData && renderReportContent()}
        {!loading && !reportData && !error && (
          <p className="no-data">Click "Generate Report" to view data</p>
        )}
      </div>
    </div>
  );
};

export default BusinessReports;
