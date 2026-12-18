
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  Home,
  Search,
  Hotel,
  Compass,
} from "lucide-react";

function NotFound() {
  return (
    <div className="not-found-page">
      <Helmet>
        <title>404 - Page Not Found | Stayora</title>
        <meta
          name="description"
          content="The page you are looking for could not be found. Return to Stayora Hotel Management and explore hotel properties."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* 404 Illustration */}
      <div className="not-found-illustration">
        <span>4</span>

        <div className="not-found-hotel-icon">
          <Hotel size={48} />
          <Search size={22} className="not-found-search-icon" />
        </div>

        <span>4</span>
      </div>

      {/* Error Content */}
      <span className="section-eyebrow">
        PAGE NOT FOUND
      </span>

      <h1>Oops! This Page Is Missing</h1>

      <p>
        The page you are looking for may have been moved,
        deleted, or the URL might be incorrect.
        Don't worry! Let's help you find your way back.
      </p>

      {/* Navigation Buttons */}
      <div className="not-found-actions">
        <Link to="/" className="welcome-primary-btn">
          <Home size={18} />
          Go to Dashboard
        </Link>

        <Link to="/hotels" className="not-found-back-btn">
          <Compass size={18} />
          Explore Hotels
        </Link>
      </div>

      {/* Footer Branding */}
      <div className="not-found-footer">
        <div className="not-found-brand">
          <Hotel size={19} />
          <strong>STAYORA</strong>
        </div>

        <span>Your stay, our priority.</span>
      </div>
    </div>
  );
}

export default NotFound;
