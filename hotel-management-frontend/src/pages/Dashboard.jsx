
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Helmet } from "react-helmet-async";
import {
  Building2,
  IndianRupee,
  Crown,
  Plus,
  ArrowRight,
  Hotel as HotelIcon,
  RefreshCw,
} from "lucide-react";

import { fetchHotels } from "../redux/hotelSlice";
import HotelCard from "../components/HotelCard";

function Dashboard() {
  const dispatch = useDispatch();

  const { hotels, total, loading, error } = useSelector(
    (state) => state.hotels
  );

  useEffect(() => {
    dispatch(fetchHotels({ limit: 6, offset: 0 }));
  }, [dispatch]);

  const averagePrice =
    hotels.length > 0
      ? hotels.reduce((sum, hotel) => sum + Number(hotel.price || 0), 0) /
        hotels.length
      : 0;

  const premiumHotels = hotels.filter(
    (hotel) => Number(hotel.price) >= 5000
  ).length;

  const recentHotels = [...hotels]
    .sort(
      (a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0)
    )
    .slice(0, 4);

  return (
    <div className="dashboard-page">
      <Helmet>
        <title>Dashboard | Stayora Hotel Management</title>
        <meta
          name="description"
          content="Manage hotel listings, monitor property details, and explore your hotel management dashboard with Stayora."
        />
        <meta
          name="keywords"
          content="Stayora, hotel management, hotel dashboard, hotel listings"
        />
      </Helmet>

      {/* Welcome Section */}
      <section className="dashboard-hero">
        <div className="dashboard-hero-content">
          <span className="hero-eyebrow">WELCOME TO STAYORA</span>

          <h1>
            Manage Your Hotels,
            <br />
            <span>Make Every Stay Special.</span>
          </h1>

          <p>
            Your complete hotel management workspace. Manage properties,
            explore listings and keep your hotel information organized.
          </p>

          <div className="hero-actions">
            <Link to="/add-hotel" className="primary-button">
              <Plus size={18} />
              Add New Hotel
            </Link>

            <Link to="/hotels" className="secondary-button">
              Explore Hotels
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="dashboard-hero-decoration">
          <div className="hero-decoration-circle">
            <HotelIcon size={82} strokeWidth={1.2} />
          </div>
          <span className="hero-decoration-label">
            YOUR HOTEL SPACE
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon stat-icon-purple">
            <Building2 size={23} />
          </div>
          <div>
            <p>Total Hotels</p>
            <h2>{total ?? hotels.length}</h2>
            <span>Properties listed</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-blue">
            <IndianRupee size={23} />
          </div>
          <div>
            <p>Average Price</p>
            <h2>
              ₹
              {averagePrice.toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })}
            </h2>
            <span>Based on loaded hotels</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-orange">
            <Crown size={23} />
          </div>
          <div>
            <p>Premium Hotels</p>
            <h2>{premiumHotels}</h2>
            <span>₹5,000 and above</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-green">
            <HotelIcon size={23} />
          </div>
          <div>
            <p>Recent Listings</p>
            <h2>{recentHotels.length}</h2>
            <span>Latest properties</span>
          </div>
        </div>
      </section>

      {/* Recent Hotels */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">DISCOVER PROPERTIES</span>
            <h2>Recent Hotel Listings</h2>
            <p>Explore the latest hotels added to your collection.</p>
          </div>

          <Link to="/hotels" className="view-all-link">
            View All Hotels <ArrowRight size={17} />
          </Link>
        </div>

        {loading && (
          <div className="loading-state">
            <RefreshCw size={25} className="loading-spinner" />
            <p>Loading hotel listings...</p>
          </div>
        )}

        {!loading && error && (
          <div className="error-message">
            <p>Unable to load hotel listings.</p>
            <button
              type="button"
              onClick={() =>
                dispatch(fetchHotels({ limit: 6, offset: 0 }))
              }
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && hotels.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">
              <HotelIcon size={38} />
            </div>
            <h3>No hotels added yet</h3>
            <p>
              Start building your hotel collection by adding your first
              property.
            </p>
            <Link to="/add-hotel" className="primary-button">
              <Plus size={18} />
              Add Your First Hotel
            </Link>
          </div>
        )}

        {!loading && !error && hotels.length > 0 && (
          <div className="dashboard-hotel-grid">
            {recentHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}
      </section>

      {/* Quick Action */}
      <section className="dashboard-bottom-banner">
        <div>
          <span>GROW YOUR COLLECTION</span>
          <h2>Ready to add another property?</h2>
          <p>
            Add hotel details, upload property images and manage your
            listings in one place.
          </p>
        </div>

        <Link to="/add-hotel" className="banner-button">
          Add Property <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default Dashboard;
