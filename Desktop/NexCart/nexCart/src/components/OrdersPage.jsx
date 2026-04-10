import React, { useState, useEffect } from 'react';
import { CategoryNavigation } from './CategoryNavigation';
import { Header } from './Header';
import { Footer } from './Footer';
import '../assets/styles.css';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [username, setUsername] = useState('');
  const [cartError, setCartError] = useState(false); // State for cart fetch error
  const [isCartLoading, setIsCartLoading] = useState(true); // State for cart loading

  useEffect(() => {
    fetchOrders();
    if (username) {
      fetchCartCount(); // Fetch cart count only if username is available
    }
  }, [username]); // Re-run cart count fetch if username changes

  useEffect(() => {
    document.body.classList.add('orders-view-body');
    return () => {
      document.body.classList.remove('orders-view-body');
    };
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:9090/api/orders', {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch orders');
      const data = await response.json();
      setOrders(data.products || []);
      setUsername(data.username || 'Guest'); // Extract username
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartCount = async () => {
    setIsCartLoading(true); // Set loading state
    try {
      const response = await fetch(`http://localhost:9090/api/cart/items/count?username=${username}`, {
        credentials: 'include',
      });
      const count = await response.json();
      setCartCount(count);
      setCartError(false); // Reset error state if successful
    } catch (error) {
      console.error('Error fetching cart count:', error);
      setCartError(true); // Set error state
    } finally {
      setIsCartLoading(false); // Remove loading state
    }
  };

  const groupedOrders = (() => {
    const groups = new Map();

    orders.forEach((order, index) => {
      const orderId = order.order_id || order.orderId || `order-${index}`;
      const orderTime = new Date(
        order.created_at || order.createdAt || order.order_date || order.date || 0
      ).getTime();
      const validTime = Number.isFinite(orderTime) && orderTime > 0;

      if (!groups.has(orderId)) {
        groups.set(orderId, {
          orderId,
          products: [],
          latestTime: validTime ? orderTime : 0,
          hasTime: validTime,
          fallbackIndex: index,
        });
      }

      const group = groups.get(orderId);
      group.products.push(order);
      group.fallbackIndex = Math.max(group.fallbackIndex, index);
      if (validTime && (!group.hasTime || orderTime > group.latestTime)) {
        group.latestTime = orderTime;
        group.hasTime = true;
      }
    });

    return Array.from(groups.values())
      .map((group) => ({
        ...group,
        totalQuantity: group.products.reduce((acc, item) => acc + Number(item.quantity ?? 1), 0),
        totalAmount: group.products.reduce((acc, item) => acc + Number(item.total_price ?? 0), 0),
      }))
      .sort((a, b) => {
        if (a.hasTime && b.hasTime && a.latestTime !== b.latestTime) {
          return b.latestTime - a.latestTime;
        }
        return b.fallbackIndex - a.fallbackIndex;
      });
  })();

  return (
    <div className="maindiv orders-page-shell">
      <div className="customer-homepage orders-page-content">
        <Header
          cartCount={isCartLoading ? '...' : cartError ? 'Error' : cartCount}
          username={username}
        />
        <main className="main-content">
          <h1 className="form-title">Your Orders</h1>
          {loading && <p>Loading orders...</p>}
          {error && <p className="error-message">{error}</p>}
          {!loading && !error && groupedOrders.length === 0 && (
            <p>No orders found. Start shopping now!</p>
          )}
          {!loading && !error && groupedOrders.length > 0 && (
            <div className="orders-list">
              {groupedOrders.map((orderGroup, index) => (
                <div
                  key={`${orderGroup.orderId}-${index}`}
                  className="order-summary-card"
                  onClick={() => setSelectedOrder(orderGroup)}
                >
                  <div className="order-summary-header">
                    <h3>Order Id : {orderGroup.orderId}</h3>
                  </div>
                  <div className="order-summary-meta">
                    <span className="order-summary-chip">Products: {orderGroup.products.length}</span>
                    <span className="order-summary-chip">Qty: {orderGroup.totalQuantity}</span>
                    <span className="order-summary-chip">Total: ₹{Number(orderGroup.totalAmount || 0).toFixed(2)}</span>
                    <span className="view-order-link">View details</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {selectedOrder && (
          <div className="orders-modal-overlay" onClick={() => setSelectedOrder(null)}>
            <div className="orders-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="orders-modal-header">
                <h2>Order Details</h2>
                <button
                  type="button"
                  className="orders-modal-close"
                  onClick={() => setSelectedOrder(null)}
                >
                  X
                </button>
              </div>
              <div className="orders-modal-body">
                <div className="orders-modal-order-id">Order Id : {selectedOrder.orderId}</div>
                <div className="orders-modal-stats">
                  <span>Products: {selectedOrder.products.length}</span>
                  <span>Quantity: {selectedOrder.totalQuantity}</span>
                  <span>Total: ₹{Number(selectedOrder.totalAmount || 0).toFixed(2)}</span>
                </div>
                <div className="orders-modal-products">
                  {selectedOrder.products.map((product, productIndex) => (
                    <div key={`${selectedOrder.orderId}-${productIndex}`} className="orders-modal-product">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="orders-modal-product-image"
                      />
                      <div className="orders-modal-product-details">
                        <h3 className="product-name">{product.name}</h3>
                        <p>{product.description}</p>
                        <p>Quantity: {product.quantity}</p>
                        <p>Price per Unit: ₹{Number(product.price_per_unit ?? 0).toFixed(2)}</p>
                        <p>Total Price: ₹{Number(product.total_price ?? 0).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </div>
  );
}
