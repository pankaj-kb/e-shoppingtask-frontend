
import React, { useState, useEffect } from "react";
import { useLoader } from "../../context/LoaderContext";
import { ShoppingCart, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";
import itemsService from "../../api/itemsService";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);

  const [cartMeta, setCartMeta] = useState({ totalAmount: 0 });
  const { showLoader, hideLoader } = useLoader();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchCart = async () => {
      showLoader();
      setError(null);
      try {
        const res = await itemsService.getCart();
        if (res && res.data && res.data.items) {
          setCart(
            res.data.items.map((item) => ({
              _id: item.item._id,
              name: item.item.name,
              image: item.item.img || "/placeholder-image.jpg",
              price: item.priceAtTimeofAdding,
              quantity: item.quantity,
              category: item.item.category,
            }))
          );
          setCartMeta({
            totalAmount: res.data.totalAmount || 0,
            status: res.data.status,
            updatedAt: res.data.updatedAt,
          });
        } else {
          setCart([]);
          setCartMeta({ totalAmount: 0 });
        }
      } catch (err) {
        setError(err.message || "Failed to fetch cart");
      } finally {
        hideLoader();
      }
    };
    fetchCart();
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };


  const handleRemove = async (id) => {
    try {
      showLoader();
      await itemsService.removeFromCart(id);
      const res = await itemsService.getCart();
      if (res && res.data && res.data.items) {
        setCart(
          res.data.items.map((item) => ({
            _id: item.item._id,
            name: item.item.name,
            image: item.item.img || "/placeholder-image.jpg",
            price: item.priceAtTimeofAdding,
            quantity: item.quantity,
            category: item.item.category,
          }))
        );
        setCartMeta({
          totalAmount: res.data.totalAmount || 0,
          status: res.data.status,
          updatedAt: res.data.updatedAt,
        });
      }
    } catch (err) {
      setError(err.message || "Failed to remove item from cart");
    } finally {
      hideLoader();
    }
  };


  const handleQuantity = async (id, delta) => {
    const item = cart.find((i) => i._id === id);
    if (!item) return;
    try {
      showLoader();
      await itemsService.addToCart(id, delta);
      const res = await itemsService.getCart();
      if (res && res.data && res.data.items) {
        setCart(
          res.data.items.map((item) => ({
            _id: item.item._id,
            name: item.item.name,
            image: item.item.img || "/placeholder-image.jpg",
            price: item.priceAtTimeofAdding,
            quantity: item.quantity,
            category: item.item.category,
          }))
        );
        setCartMeta({
          totalAmount: res.data.totalAmount || 0,
          status: res.data.status,
          updatedAt: res.data.updatedAt,
        });
      }
    } catch (err) {
      setError(err.message || "Failed to update quantity");
    } finally {
      hideLoader();
    }
  };



  return (
    <div className="cartpage-root">
      <h2 className="cart-title">
        <ShoppingCart size={28} style={{ marginRight: 8 }} /> Cart
      </h2>
      {error ? (
        <div className="no-items"><h3>{error}</h3></div>
      ) : cart.length === 0 ? (
        <div className="no-items">
          <h3>Your cart is empty</h3>
          <p>Start shopping to add items to your cart.</p>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items-list">
            {cart.map((item) => (
              <div className="cart-item-card" key={item._id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                />
                <div className="cart-item-details">
                  <div className="cart-item-header">
                    <span className="cart-item-name">{item.name}</span>
                    <button
                      className="cart-remove-btn"
                      onClick={() => handleRemove(item._id)}
                      title="Remove from cart"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div className="cart-item-meta">
                    <span className="cart-item-category">{item.category}</span>
                  </div>
                  <div className="cart-item-actions">
                    <div className="cart-qty-group">
                      <button
                        className="cart-qty-btn"
                        onClick={() => handleQuantity(item._id, -1)}
                        disabled={item.quantity === 1}
                      >
                        -
                      </button>
                      <span className="cart-qty">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => handleQuantity(item._id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-item-price">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartMeta.totalAmount)}</span>
            </div>
            <div className="cart-summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>Total</span>
              <span>{formatPrice(cartMeta.totalAmount)}</span>
            </div>
            <button
              className="cart-order-btn"
              disabled={cart.length === 0}
              onClick={() => navigate("/payment")}
            >
              Create Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
