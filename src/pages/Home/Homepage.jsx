import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLoader } from "../../context/LoaderContext";
import { Search, ShoppingCart, Heart, Star } from "lucide-react";
import "./Homepage.css";
import itemsService from "../../api/itemsService";

const Homepage = () => {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({});
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const debounceTimeout = useRef();
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const { showLoader, hideLoader } = useLoader();
  const fetchItems = useCallback(async () => {
    try {
      showLoader();
      const params = {
        page: currentPage,
        limit: 12,
        sortBy,
        sortOrder,
      };
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
      const response = await itemsService.getHomepageItems(params);
      setItems(response.data.items);
      setPagination(response.data.pagination);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch items:", err);
      setError(err.message || "Failed to load items");
    } finally {
      hideLoader();
    }
  }, [currentPage, debouncedSearch, sortBy, sortOrder]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400);
    return () => clearTimeout(debounceTimeout.current);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    setDebouncedSearch(searchTerm);
  };

  const handleFilterChange = () => {
    setCurrentPage(1);
    fetchItems();
  };

  const addToCart = async (itemId) => {
    try {
      await itemsService.addToCart(itemId, 1);
      console.log("Added to cart successfully");
    } catch (error) {
      console.error("Failed to add to cart:", error);
    }
  };

  const toggleWishlist = async (item) => {
    const action = item.isInWishlist ? "remove" : "add";
    try {
      if (action === "add") {
        await itemsService.addToWishlist(item._id);
      } else {
        await itemsService.removeFromWishlist(item._id);
      }
      setItems((prevItems) =>
        prevItems.map((i) =>
          i._id === item._id ? { ...i, isInWishlist: !item.isInWishlist } : i
        )
      );
    } catch (error) {
      console.error("Failed to update wishlist:", error);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button onClick={fetchItems} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="homepage">
      <section className="filters-section">
        <div className="container">
          <div className="filters-container">
            <div className="search-form">
              <div className="search-input-group">
                <Search size={20} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch(e)}
                  className="search-input"
                />
              </div>
              <button onClick={handleSearch} className="search-button">
                Search
              </button>
            </div>

            <div className="filter-controls">
              <div className="sort-controls">
                <select
                  value={`${sortBy}-${sortOrder}`}
                  onChange={(e) => {
                    const [field, order] = e.target.value.split("-");
                    setSortBy(field);
                    setSortOrder(order);
                    handleFilterChange();
                  }}
                  className="filter-select"
                >
                  <option value="createdAt-desc">Newest First</option>
                  <option value="createdAt-asc">Oldest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="items-section">
        <div className="container">
          {items.length === 0 ? (
            <div className="no-items">
              <h3>No items found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <>
              <div className="results-info">
                <p>
                  Showing {items.length} of {pagination.totalItems} products
                  {searchTerm && ` for "${searchTerm}"`}
                </p>
              </div>

              <div className="items-grid">
                {items.map((item) => (
                  <div key={item._id} className="item-card">
                    <div className="item-image-container">
                      <img
                        src={item.image || "/placeholder-image.jpg"}
                        alt={item.name}
                        className="item-image"
                      />
                      <button
                        onClick={() => toggleWishlist(item)}
                        className={`wishlist-toggle ${
                          item.isInWishlist ? "active" : ""
                        }`}
                      >
                        <Heart
                          size={20}
                          fill={item.isInWishlist ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    <div className="item-content">
                      <h3 className="item-name">{item.name}</h3>

                      {item.rating && (
                        <div className="item-rating">
                          <Star size={16} fill="currentColor" />
                          <span>{item.rating}</span>
                          {item.reviewCount && (
                            <span>({item.reviewCount})</span>
                          )}
                        </div>
                      )}

                      <div className="item-footer">
                        <div className="item-price">
                          {item.originalPrice &&
                            item.originalPrice > item.price && (
                              <span className="original-price">
                                {formatPrice(item.originalPrice)}
                              </span>
                            )}
                          <span className="current-price">
                            {formatPrice(item.price)}
                          </span>
                        </div>

                        <button
                          onClick={() => addToCart(item._id)}
                          className="add-to-cart-button"
                        >
                          <ShoppingCart size={18} />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {pagination.totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => setCurrentPage(pagination.prevPage)}
                    disabled={!pagination.hasPrevPage}
                    className="pagination-button"
                  >
                    Previous
                  </button>

                  <div className="pagination-info">
                    Page {pagination.currentPage} of {pagination.totalPages}
                  </div>

                  <button
                    onClick={() => setCurrentPage(pagination.nextPage)}
                    disabled={!pagination.hasNextPage}
                    className="pagination-button"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Homepage;
