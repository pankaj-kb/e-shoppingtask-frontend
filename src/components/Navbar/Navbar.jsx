import React, { useState, useRef, useEffect } from "react";
import { ShoppingCart, Heart, User, LogOut, ClipboardList } from "lucide-react";
import "./Navbar.css";
import { useAuth } from "../../context/AuthContext";
import authService from "../../api/authService";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, setUser } = useAuth();
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      setUser(null);
      setIsUserMenuOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleNavigate = (route) => {
    navigate(`/${route}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <h1 className="brand-text" onClick={() => handleNavigate("home")}>
              SnapKart
            </h1>
          </div>

          <div className="navbar-actions">

            <button className="action-button">
              <Heart size={24} onClick={() => handleNavigate("wishlist")} />
            </button>

            <button className="action-button">
              <ShoppingCart size={24} onClick={() => handleNavigate("cart")} />
            </button>

            <button className="action-button" onClick={() => handleNavigate("orders")}> <ClipboardList size={24} /> </button>

            <div className="user-menu" ref={userMenuRef}>
              <button
                onClick={toggleUserMenu}
                className="action-button user-button"
              >
                <User size={24} />
              </button>

              {isUserMenuOpen && (
                <div className="user-dropdown">
                  <div className="dropdown-arrow"></div>

                  <div className="dropdown-content">
                    <div className="user-info">
                      <p className="user-label">Signed in as</p>
                      <p className="user-name">
                        {user?.fullName ||
                          user?.firstName + " " + (user?.lastName || "") ||
                          user?.name ||
                          "User"}
                      </p>
                      {user?.email && (
                        <p className="user-email">{user.email}</p>
                      )}
                      {user?.role === "admin" && (
                        <p className="user-role" style={{ color: '#e67e22', fontWeight: 600, marginTop: 4 }}>
                          Admin
                        </p>
                      )}
                    </div>

                    <button onClick={handleLogout} className="logout-button">
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
