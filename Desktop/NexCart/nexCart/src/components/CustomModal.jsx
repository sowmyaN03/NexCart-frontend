
// CustomModal.jsx
import React, { useState } from "react";
import { API_CONFIG, apiCall } from "../config/apiConfig";
import "../assets/styles.css";

const CustomModal = ({ modalType, onClose, onSubmit, response }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    imageUrl: "",
  });

  const [inputValue, setInputValue] = useState(""); // Generalized input for all cases

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGeneralInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    switch (modalType) {
      case "addProduct": {
        const processedData = {
          ...formData,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock, 10),
          categoryId: parseInt(formData.categoryId, 10),
        };
        onSubmit(processedData);
        break;
      }
      case "deleteProduct": {
        const productId = parseInt(inputValue, 10);
        onSubmit({ productId });
        break;
      }
      case "viewUser": {
        const userId = parseInt(inputValue, 10);
        onSubmit({ userId });
        break;
      }
      case "modifyUser": {
        // Handled by ModifyUserFormComponent below.
        break;
      }
      case "monthlyBusiness": {
        const month = formData.month;
        const year = formData.year;
        onSubmit({ month, year });
        break;
      }
      case "dailyBusiness": {
        const date = formData.date;
        onSubmit({ date });
        break;
      }

      case "yearlyBusiness": {
        const year = formData.year;
        onSubmit({ year });
        break;
      }

      case "overallBusiness": {
        onSubmit();
        break;
      }

      default:
        break;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Add Product Form */}
        {modalType === "addProduct" &&
          (!response ? (
            <>
              <h2>Add Product</h2>
              <form className="modal-form">
                <div className="modal-form-item">
                  <label htmlFor="name">Name:</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="modal-form-item">
                  <label htmlFor="price">Price:</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="modal-form-item">
                  <label htmlFor="stock">Stock:</label>
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    placeholder="Stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="modal-form-item">
                  <label htmlFor="categoryId">Category ID:</label>
                  <input
                    type="number"
                    id="categoryId"
                    name="categoryId"
                    placeholder="Category ID"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="modal-form-item">
                  <label htmlFor="imageUrl">Image URL:</label>
                  <input
                    type="text"
                    id="imageUrl"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="modal-form-item">
                  <label htmlFor="description">Description:</label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleInputChange}
                  ></textarea>
                </div>
              </form>

              <button onClick={handleSubmit}>Submit</button>
              <button onClick={onClose}>Cancel</button>
            </>
          ) : (
            <>
              <div className="success-section">
                <div className="success-icon">✓</div>
                <h2>Product Added Successfully!</h2>
                <div className="product-preview">
                  {response.imageUrl && (
                    <img 
                      src={response.imageUrl} 
                      alt={response.product?.name || 'Product'} 
                      className="product-image" 
                    />
                  )}
                  <div className="product-info">
                    {(() => {
                      const productData = response.product || response;
                      return (
                        <>
                          <p><strong>Name:</strong> {productData.name || 'N/A'}</p>
                          <p><strong>Description:</strong> {productData.description || 'N/A'}</p>
                          <p><strong>Price:</strong> ₹{productData.price ? parseFloat(productData.price).toLocaleString('en-IN', {minimumFractionDigits: 2}) : 'N/A'}</p>
                          <p><strong>Stock:</strong> {productData.stock || 'N/A'}</p>
                          <p><strong>Category:</strong> {productData.category?.categoryName || productData.categoryId || 'N/A'}</p>
                        </>
                      );
                    })()}
                  </div>
                </div>
                <div className="form-actions">
                  <button className="btn-primary" onClick={onClose}>
                    Close
                  </button>
                </div>
              </div>
            </>

          ))}

        {/* Delete Product Form */}
        {modalType === "deleteProduct" &&
          (!response ? (
            <>
              <h2>Delete Product</h2>
              <form>
                <input
                  type="number"
                  placeholder="Enter Product ID"
                  value={inputValue}
                  onChange={handleGeneralInputChange}
                />
              </form>
              <button onClick={handleSubmit}>Delete</button>
              <button onClick={onClose}>Cancel</button>
            </>
          ) : (
            <>
              {response.message?.startsWith('Error') ? (
                <div className="error-section">
                  <div className="error-icon">✕</div>
                  <h2>Delete Failed</h2>
                  <p>{response.message}</p>
                </div>
              ) : (
                <div className="success-section">
                  <div className="success-icon">✓</div>
                  <h2>{response.message || 'Product Deleted Successfully'}</h2>
                </div>
              )}
              <button className="btn-secondary" onClick={onClose}>Close</button>
            </>
          ))}


        {/* View User Details Form */}
        {modalType === "viewUser" && (
          <>
            <h2>View User Details</h2>
            <form>
              <input
                type="number"
                placeholder="Enter User ID"
                value={inputValue}
                onChange={handleGeneralInputChange}
              />
            </form>
            <button onClick={handleSubmit}>Submit</button>
            <button onClick={onClose}>Cancel</button>
          </>
        )}

        {/* Response Display */}
        {modalType === "response" && response && (
          <>
            {response.user ? (
              <>
                <h2>User Details</h2>
                <div className="user-details">
                  <p>
                    <strong>User ID:</strong> {response.user.userId}
                  </p>
                  <p>
                    <strong>Username:</strong> {response.user.username}
                  </p>
                  <p>
                    <strong>Email:</strong> {response.user.email}
                  </p>
                  <p>
                    <strong>Role:</strong> {response.user.role}
                  </p>
                  <p>
                    <strong>Created At:</strong>{" "}
                    {new Date(response.user.createdAt).toLocaleString()}
                  </p>
                  <p>
                    <strong>Updated At:</strong>{" "}
                    {new Date(response.user.updatedAt).toLocaleString()}
                  </p>
                </div>
              </>
            ) : (
              <>
                <h2>Error 1</h2>
                <p>Something went wrong.</p>
              </>
            )}
            <button onClick={onClose}>Back to Dashboard</button>
          </>
        )}
        {modalType === "monthlyBusiness" && (
          <>
            <form className="modal-form">
              {!response && (
                <>
                  <div className="modal-form-item">
                    <label htmlFor="name">Month:</label>
                    <input
                      type="number"
                      id="month"
                      name="month"
                      placeholder="10"
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="modal-form-item">
                    <label htmlFor="name">Year:</label>
                    <input
                      type="number"
                      id="year"
                      name="year"
                      placeholder="2025"
                      onChange={handleInputChange}
                    />
                  </div>
                  <button onClick={handleSubmit}>Sumbit</button>
                </>
              )}
              {response && (
                <div>
<div className="business-response-item">
                    <div className="total-business-display">
                      Total Business: ₹{response?.monthlyBusiness?.totalBusiness?.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}
                    </div>
                  </div>
                  <div className="business-response-item">
                    <h5>Category Sales</h5>
                  </div>
                  {Object.keys(response?.monthlyBusiness?.categorySales || {})?.map(
                    (key) => {
                      return (
                        <div key={key} className="business-response-item">
                          <div>{key}</div>
                          <div>
                            ₹{response?.monthlyBusiness?.categorySales[key]?.toFixed(2) || 0}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              )}

              <button onClick={onClose}>Cancel</button>
            </form>
          </>
        )}

        {modalType === "dailyBusiness" && (
          <>
            <form className="modal-form">
              {!response && (
                <>
                  <div className="modal-form-item">
                    <label htmlFor="date">Date:</label>
                    <input
                      type="text"
                      id="date"
                      name="date"
                      placeholder="2025-12-31"
                      onChange={handleInputChange}
                    />
                  </div>
                  <button onClick={handleSubmit}>Sumbit</button>
                </>
              )}
              {response && (
                <div>
<div className="business-response-item">
                    <div className="total-business-display">
                      Total Business: ₹{response?.dailyBusiness?.totalBusiness?.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}
                    </div>
                  </div>
                  <div className="business-response-item">
                    <h5>Category Sales</h5>
                  </div>
                  {Object.keys(response?.dailyBusiness?.categorySales || {})?.map(
                    (key) => {
                      return (
                        <div key={key} className="business-response-item">
                          <div>{key}</div>
                          <div>
                            ₹{response?.dailyBusiness?.categorySales[key]?.toFixed(2) || 0}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              )}

              <button onClick={onClose}>Cancel</button>
            </form>
          </>
        )}

        {modalType === "yearlyBusiness" && (
          <>
            <form className="modal-form">
              {!response && (
                <>
                  <div className="modal-form-item">
                    <label htmlFor="year">Year:</label>
                    <input
                      type="number"
                      id="year"
                      name="year"
                      placeholder="2025"
                      onChange={handleInputChange}
                    />
                  </div>
                  <button onClick={handleSubmit}>Sumbit</button>
                </>
              )}
              {response && (
                <div>
<div className="business-response-item">
                    <div className="total-business-display">
                      Total Business: ₹{response?.yearlyBusiness?.totalBusiness?.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}
                    </div>
                  </div>
                  <div className="business-response-item">
                    <h5>Category Sales</h5>
                  </div>
                  {Object.keys(response?.yearlyBusiness?.categorySales || {})?.map(
                    (key) => {
                      return (
                        <div key={key} className="business-response-item">
                          <div>{key}</div>
                          <div>
                            ₹{response?.yearlyBusiness?.categorySales[key]?.toFixed(2) || 0}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              )}

              <button onClick={onClose}>Cancel</button>
            </form>
          </>
        )}

        {modalType === "overallBusiness" && (
          <>
            <form className="modal-form">
              {!response && (
                <>
                  <button onClick={handleSubmit}>Get Overall Business </button>
                </>
              )}
              {response && (
                <div>
<div className="business-response-item">
                    <div className="total-business-display">
                      Total Business: ₹{response?.overallBusiness?.totalBusiness?.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}
                    </div>
                  </div>
                  <div className="business-response-item">
                    <h5>Category Sales</h5>
                  </div>
                  {Object.keys(response?.overallBusiness?.categorySales || {})?.map(
                    (key) => {
                      return (
                        <div key={key} className="business-response-item">
                          <div>{key}</div>
                          <div>
                            ₹{response?.overallBusiness?.categorySales[key]?.toFixed(2) || 0}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              )}

              <button onClick={onClose}>Cancel</button>
            </form>
          </>
        )}

        {/* ModifyUser */}
        {modalType === "modifyUser" && (
          <ModifyUserFormComponent onClose={onClose} />
        )}
      </div>
    </div>
  );
};

export default CustomModal;

const ModifyUserFormComponent = ({ onClose }) => {
  const [userId, setUserId] = useState("");
  const [userDetails, setUserDetails] = useState(null);
  const [updated, setUpdated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const normalizeUserResponse = (data) => data?.user || data?.data || data;
  const fetchUserById = async (id) => {
    const safeId = encodeURIComponent(id);
    const endpointBases = [
      API_CONFIG.ENDPOINTS.GET_USER_BY_ID,
    ];


    const attempts = endpointBases.flatMap((base) => [
      {
        endpoint: `${base}?userId=${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: `${base}?userid=${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: `${base}?id=${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: `${base}/${safeId}`,
        options: { method: "GET" },
      },
      {
        endpoint: base,
        options: { method: "POST", body: JSON.stringify({ userId: id }) },
      },
      {
        endpoint: base,
        options: { method: "POST", body: JSON.stringify({ id }) },
      },
      {
        endpoint: base,
        options: { method: "PUT", body: JSON.stringify({ userId: id }) },
      },
    ]);

    let lastError = null;
    for (const attempt of attempts) {
      try {
        return await apiCall(attempt.endpoint, attempt.options);
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error("Unable to fetch user details");
  };

  const handleFetchUser = async (e) => {
    e.preventDefault();
    setError("");
    setUpdated(false);

    const parsedUserId = parseInt(userId, 10);
    if (Number.isNaN(parsedUserId)) {
      setError("Please enter a valid User ID");
      return;
    }

    setLoading(true);
    try {
      const response = await fetchUserById(parsedUserId);
      const normalizedUser = normalizeUserResponse(response);
      if (!normalizedUser || typeof normalizedUser !== "object") {
        throw new Error("Invalid user response from server");
      }
      setUserDetails(normalizedUser);
      setUserId(String(parsedUserId));
    } catch (error) {
      setError(error.message || "Error fetching user details");
      setUserDetails(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    setError("");
    const formData = new FormData(e.target);

    const username = formData.get("username");
    const email = formData.get("email");
    const role = formData.get("role");
    const parsedUserId = parseInt(userId, 10);

    if (Number.isNaN(parsedUserId)) {
      setError("Invalid User ID");
      return;
    }

    setLoading(true);
    try {
      const response = await apiCall(API_CONFIG.ENDPOINTS.MODIFY_USER, {
        method: "PUT",
        body: JSON.stringify({
          userId: parsedUserId,
          username,
          email,
          role,
        }),
      });

      const normalizedUser = normalizeUserResponse(response);
      setUpdated(true);
      setUserDetails(normalizedUser);
    } catch (error) {
      setError(error.message || "Error updating user details");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setUserDetails(null);
    setUpdated(false);
    setError("");
    setUserId("");
  };

  if (!userDetails) {
    return (
      <form onSubmit={handleFetchUser}>
        <div className="modal-form-item">
          <label htmlFor="user-id">User ID:</label>
          <input
            type="text"
            id="user-id"
            name="user-id"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Fetching..." : "Get User"}
        </button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </form>
    );
  }

  if (userDetails && !updated) {
    return (
      <div>
        <form onSubmit={handleUpdateUser} className="modal-form">
          <div className="modal-form-item">
            <label htmlFor="user-id">User ID:</label>
            <input
              type="text"
              id="user-id"
              name="user-id"
              value={userDetails.userId ?? userDetails.id ?? userId}
              readOnly
            />
          </div>
          <div className="modal-form-item">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              defaultValue={userDetails?.username}
            />
          </div>

          <div className="modal-form-item">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              defaultValue={userDetails?.email}
            />
          </div>
          <div className="modal-form-item">
            <label htmlFor="role">Role:</label>
            <input
              type="text"
              id="role"
              name="role"
              defaultValue={userDetails.role}
            />
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Submit"}
          </button>
          <button type="button" onClick={handleCancelEdit}>
            Cancel Edit
          </button>
          <button type="button" onClick={onClose}>
            Back to Dashboard
          </button>
        </form>
      </div>
    );
  }
  if (updated) {
    return (
      <div>
        <h2>Updated User Details</h2>
        <div className="user-details">
          <p>
            <strong>User ID:</strong> {userDetails.userId}
          </p>
          <p>
            <strong>Username:</strong> {userDetails.username}
          </p>
          <p>
            <strong>Email:</strong> {userDetails.email}
          </p>
          <p>
            <strong>Role:</strong> {userDetails.role}
          </p>
        </div>
        <button onClick={onClose}>Close</button>
      </div>
    );
  }
  return <></>;
};
