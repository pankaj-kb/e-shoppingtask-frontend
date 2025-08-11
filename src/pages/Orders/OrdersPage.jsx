import React, { useEffect, useState } from "react";
import itemsService from "../../api/itemsService";
import { useAuth } from "../../context/AuthContext";
import { useLoader } from "../../context/LoaderContext";
import { ShoppingCart } from "lucide-react";
import "./OrdersPage.css";

const OrdersPage = () => {
  const { user } = useAuth();
  const { showLoader, hideLoader } = useLoader();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      showLoader();
      setError(null);
      try {
        let response;
        if (user?.role === "admin") {
          response = await itemsService.getAllOrders();
        } else {
          response = await itemsService.getUserOrders();
        }
        setOrders(response.data?.docs || response.data?.orders || response.data || []);
      } catch (err) {
        setError(err.message || "Failed to fetch orders");
      } finally {
        hideLoader();
      }
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="orders-page-root">
      <h2 className="orders-title">
        <ShoppingCart size={28} style={{ marginRight: 8 }} /> Orders
      </h2>
      {error ? (
        <div className="error">{error}</div>
      ) : orders.length === 0 ? (
        <div>No orders found.</div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="cart-item-card order-item-card" key={order._id} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '2.5rem', minHeight: 120 }}>
              <div className="cart-summary" style={{ margin: 0, minWidth: 260, maxWidth: 340, width: '100%' }}>
                <h3>Order Summary</h3>
                <div className="cart-summary-row">
                  <span>Date</span>
                  <span>{order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Total Items</span>
                  <span>{order.items.reduce((sum, i) => sum + i.quantity, 0)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Total Price</span>
                  <span>₹{order.totalAmount}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Status</span>
                  <span>{order.status}</span>
                </div>
                {user?.role === "admin" && order.customer && (
                  <div className="cart-summary-row">
                    <span>User</span>
                    <span>{order.customer.name || order.customer.fullName || order.customer.email}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
