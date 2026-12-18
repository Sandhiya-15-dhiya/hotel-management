
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Search,
  Plus,
  SlidersHorizontal,
  Hotel,
  X,
  ArrowUpDown,
  RefreshCw,
} from "lucide-react";

import {
  fetchHotels,
  removeHotel,
} from "../redux/hotelSlice";

import HotelCard from "../components/HotelCard";

function Hotels() {
  const dispatch = useDispatch();

  const { hotels, total, loading, error } = useSelector(
    (state) => state.hotels
  );

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [sortOrder, setSortOrder] = useState("default");

  const limit = 9;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  useEffect(() => {
    dispatch(
      fetchHotels({
        search: search.trim(),
        minPrice,
        maxPrice,
        limit,
        offset: (page - 1) * limit,
      })
    );
  }, [dispatch, search, minPrice, maxPrice, page]);

  const handleDelete = async () => {
    if (!selectedHotel) return;

    const result = await dispatch(removeHotel(selectedHotel.id));

    if (removeHotel.fulfilled.match(result)) {
      setSelectedHotel(null);
      window.alert("Hotel deleted successfully!");

      const nextPage =
        hotels.length === 1 && page > 1 ? page - 1 : page;

      if (nextPage !== page) {
        setPage(nextPage);
      } else {
        dispatch(
          fetchHotels({
            search: search.trim(),
            minPrice,
            maxPrice,
            limit,
            offset: (page - 1) * limit,
          })
        );
      }
    }
  };

  const clearFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setSortOrder("default");
    setPage(1);
  };

  const sortedHotels = [...hotels].sort((a, b) => {
    if (sortOrder === "low-high") {
      return Number(a.price) - Number(b.price);
    }

    if (sortOrder === "high-low") {
      return Number(b.price) - Number(a.price);
    }

    return 0;
  });

  const retryLoading = () => {
    dispatch(
      fetchHotels({
        search: search.trim(),
        minPrice,
        maxPrice,
        limit,
        offset: (page - 1) * limit,
      })
    );
  };

  return (
    <div className="hotels-page">
      <Helmet>
        <title>Explore Hotels | Stayora</title>
        <meta
          name="description"
          content="Explore and manage hotel properties with Stayora. Search hotels, filter by price, view details and manage hotel listings."
        />
        <meta
          name="keywords"
          content="hotels, hotel listings, hotel management, Stayora, hotel search"
        />
      </Helmet>

      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">HOTEL DIRECTORY</span>
          <h1>Explore Hotels</h1>
          <p>Manage and discover all your listed properties.</p>
        </div>

        <Link to="/add-hotel" className="primary-button">
          <Plus size={18} />
          Add New Hotel
        </Link>
      </div>

      {/* Search and Filter */}
      <div className="hotel-filter-panel">
        <div className="hotel-search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search hotels by name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          {search && (
            <button
              type="button"
              className="search-clear-button"
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="filter-toggle-button"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={17} />
          Filters
        </button>

        <button
          type="button"
          className="filter-toggle-button"
          onClick={() =>
            setSortOrder(
              sortOrder === "default"
                ? "low-high"
                : sortOrder === "low-high"
                ? "high-low"
                : "default"
            )
          }
        >
          <ArrowUpDown size={17} />
          {sortOrder === "low-high"
            ? "Price: Low to High"
            : sortOrder === "high-low"
            ? "Price: High to Low"
            : "Sort Price"}
        </button>

        {(search || minPrice || maxPrice || sortOrder !== "default") && (
          <button
            type="button"
            className="clear-filter-button"
            onClick={clearFilters}
          >
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      {/* Price Filters */}
      {showFilters && (
        <div className="hotel-price-filters">
          <div>
            <label htmlFor="minPrice">Minimum Price (₹)</label>
            <input
              id="minPrice"
              type="number"
              min="0"
              placeholder="Min price"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div>
            <label htmlFor="maxPrice">Maximum Price (₹)</label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              placeholder="Max price"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <p>
            Filter properties according to your preferred budget.
          </p>
        </div>
      )}

      {/* Results Heading */}
      <div className="hotel-results-heading">
        <div>
          <h2>Available Properties</h2>
          <p>{total} hotels found</p>
        </div>

        <span className="hotel-results-count">
          Page {page} of {totalPages}
        </span>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="hotels-loading">
          <RefreshCw size={28} className="loading-spinner" />
          <p>Loading beautiful hotels...</p>
        </div>
      ) : error ? (
        <div className="hotels-empty-state">
          <Hotel size={42} />
          <h3>Unable to load hotels</h3>
          <p>{error}</p>

          <button
            type="button"
            className="primary-button"
            onClick={retryLoading}
          >
            <RefreshCw size={17} />
            Try Again
          </button>
        </div>
      ) : sortedHotels.length === 0 ? (
        <div className="hotels-empty-state">
          <Hotel size={48} />
          <h3>No hotels found</h3>
          <p>
            Try changing your search or price filters, or add your first hotel.
          </p>

          <Link to="/add-hotel" className="primary-button">
            <Plus size={17} />
            Add Hotel
          </Link>
        </div>
      ) : (
        <div className="hotel-listing-grid">
          {sortedHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onDelete={setSelectedHotel}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && !error && total > limit && (
        <div className="hotel-pagination">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((previous) => previous - 1)}
          >
            Previous
          </button>

          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          )
            .filter(
              (number) =>
                number === 1 ||
                number === totalPages ||
                Math.abs(number - page) <= 1
            )
            .map((number) => (
              <button
                type="button"
                key={number}
                className={page === number ? "active" : ""}
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            ))}

          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((previous) => previous + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {selectedHotel && (
        <div
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedHotel(null);
            }
          }}
        >
          <div
            className="delete-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <div className="delete-modal-icon">
              <Hotel size={25} />
            </div>

            <h2 id="delete-title">Delete Hotel?</h2>

            <p>
              Are you sure you want to delete{" "}
              <strong>{selectedHotel.title}</strong>? This action cannot be
              undone.
            </p>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="cancel-delete-button"
                onClick={() => setSelectedHotel(null)}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-button"
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Hotels;
