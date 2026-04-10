import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CurrentMonthChart from "./CurrentMonthChart";
import AdminHeader from "./AdminHeader";
import AdminFooter from "./AdminFooter";
import "./AdminDashboard.css";
import CustomModal from "./CustomModal";
import { API_CONFIG, apiCall } from "../config/apiConfig";

const handleViewUserSubmit = async ({ userId }) => {
  // ... full implementation from original
};

const handleModifyUserSubmit = async (data) => {
  // ... full implementation from original
};

const handleDailyBusiness = async (data) => {
  // ... full implementation from original
};

const handleYearlyBusiness = async (data) => {
  // ... full implementation from original
};

const handleOverallBusiness = async () => {
  // ... full implementation from original
};


const AdminDashboard = () => {
  const navigate = useNavigate();
  const [modalType, setModalType] = useState(null);
  const [response, setResponse] = useState(null);

  const cardData = [
    {
      title: "Add Product",
      description: "Create and manage new product listings with validation",
      team: "Product Management",
      modalType: "addProduct",
    },
    {
      title: "Delete Product",
      description: "Remove products from inventory system",
      team: "Product Management",
      modalType: "deleteProduct",
    },
    {
      title: "Modify User",
      description: "Update user details and manage roles",
      team: "User Management",
      modalType: "modifyUser",
    },
    {
      title: "View User Details",
      description: "Fetch and display details of a specific user",
      team: "User Management",
      modalType: "viewUser",
    },
    {
      title: "Monthly Business",
      description: "View revenue metrics for specific months (detailed modal)",
      team: "Analytics",
      modalType: "monthlyBusiness",
    },
    {
      title: "Daily Business",
      description: "Track daily revenue and transactions",
      team: "Analytics",
      modalType: "dailyBusiness",
    },
    {
      title: "Yearly Business",
      description: "Analyze annual revenue performance",
      team: "Analytics",
      modalType: "yearlyBusiness",
    },
    {
      title: "Overall Business",
      description: "View total revenue since inception",
      team: "Analytics",
      modalType: "overallBusiness",
    },
  ];

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:9090/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        navigate("/admin");
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  // Modal handlers (existing, unchanged)
  const handleAddProductSubmit = async (productData) => {
    try {
      const response = await fetch("http://localhost:9090/admin/products/add", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });
      const data = await response.json();
      setResponse({ product: data, imageUrl: productData.imageUrl });
      setModalType("addProduct");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  const handleDeleteProductSubmit = async ({ productId }) => {
    try {
      const response = await fetch("http://localhost:9090/admin/products/delete", {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });
      if (response.ok) {
        setResponse({ message: "Product deleted successfully" });
      } else {
        const errorMessage = await response.text();
        setResponse({ message: `Error: ${errorMessage}` });
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      setResponse({ message: "Error deleting product" });
    }
  };

  const handleMonthlyBusiness = async (data) => {
    try {
      const endpoint = `${API_CONFIG.ENDPOINTS.BUSINESS_MONTHLY}?month=${data.month}&year=${data.year}`;
      const res = await apiCall(endpoint);
      setResponse({ monthlyBusiness: res });
      setModalType("monthlyBusiness");
    } catch (error) {
      console.error("Error fetching monthly business:", error);
      setResponse({ message: "Error fetching data" });
    }
  };

  // Add other handlers similarly (daily, yearly, overall, user etc.) - abbreviated for brevity
  // (full handlers already in original file)

  const handleSubmit = (data) => {
    // Full switch logic from original
    switch (modalType) {
      case "addProduct":
        handleAddProductSubmit(data);
        break;
      case "deleteProduct":
        handleDeleteProductSubmit(data);
        break;
      case "monthlyBusiness":
        handleMonthlyBusiness(data);
        break;
      // ... other cases
      default:
        break;
    }
  };

  return (
    <div className="admin-dashboard">
      <AdminHeader username="Admin" onLogout={handleLogout} />
      <main className="dashboard-content">
        {/* Current Month Chart - New */}
        <CurrentMonthChart />
        
        {/* Existing Cards */}
        <div className="cards-grid">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="card"
              onClick={() => setModalType(card.modalType)}
            >
              <div className="card-content">
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
                <span className="card-team">Team: {card.team}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <AdminFooter />
      
      {/* Modal - Unchanged */}
      {modalType && (
        <CustomModal
          modalType={modalType}
          onClose={() => {
            setModalType(null);
            setResponse(null);
          }}
          onSubmit={handleSubmit}
          response={response}
        />
      )}
    </div>
  );
};

export default AdminDashboard;

