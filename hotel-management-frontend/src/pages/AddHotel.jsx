
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  CheckCircle,
  Hotel,
  Plus,
  Image,
  MapPin,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

import HotelForm from "../components/HotelForm";
import { createHotel } from "../redux/hotelSlice";

function AddHotel() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.hotels);

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleAddHotel = async (hotelData) => {
    setError("");
    setSuccess(false);

    try {
      await dispatch(createHotel(hotelData)).unwrap();

      setSuccess(true);

      setTimeout(() => {
        navigate("/hotels");
      }, 1500);
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : err?.message || "Unable to add hotel. Please try again."
      );
    }
  };

  return (
    <div className="add-hotel-page">
      <Helmet>
        <title>Add New Hotel | Stayora</title>
        <meta
          name="description"
          content="Create a new hotel listing in Stayora. Add property information, upload images, enter location coordinates and set pricing."
        />
        <meta
          name="keywords"
          content="add hotel, hotel listing, property management, Stayora"
        />
      </Helmet>

      {/* Back Navigation */}
      <div className="page-top-navigation">
        <Link to="/hotels" className="back-link">
          <ArrowLeft size={18} />
          Back to Hotels
        </Link>
      </div>

      {/* Page Banner */}
      <section className="form-page-banner">
        <div className="form-banner-icon">
          <Hotel size={30} />
        </div>

        <div>
          <span className="section-eyebrow">
            PROPERTY MANAGEMENT
          </span>

          <h1>Add New Hotel</h1>

          <p>
            Add a new property to your collection with complete information,
            images, location and pricing.
          </p>
        </div>
      </section>

      {/* Success Message */}
      {success && (
        <div className="form-success-message">
          <CheckCircle size={22} />

          <div>
            <strong>Hotel Added Successfully!</strong>
            <p>Your new hotel property has been saved.</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="form-error-message">
          <strong>Unable to add hotel</strong>
          <p>{error}</p>
        </div>
      )}

      {/* Main Form Layout */}
      <div className="hotel-form-layout">
        <div className="hotel-form-main">
          <div className="form-card-header">
            <div>
              <h2>Hotel Information</h2>
              <p>
                Fill in the details below to create your listing.
              </p>
            </div>

            <span className="required-label">
              * Required fields
            </span>
          </div>

          <HotelForm
            onSubmit={handleAddHotel}
            loading={loading}
            submitText="Create Hotel"
          />
        </div>

        {/* Guidance Sidebar */}
        <aside className="form-guidance-card">
          <div className="guidance-icon">
            <Plus size={23} />
          </div>

          <h3>Creating a Hotel Listing</h3>

          <p>
            Add accurate information to make your hotel listing complete
            and easy to explore.
          </p>

          <div className="guidance-step">
            <span>01</span>
            <div>
              <strong>Basic Information</strong>
              <small>Enter hotel name and description.</small>
            </div>
          </div>

          <div className="guidance-step">
            <span>02</span>
            <div>
              <strong>Upload Image</strong>
              <small>Choose a clear property photograph.</small>
            </div>
          </div>

          <div className="guidance-step">
            <span>03</span>
            <div>
              <strong>Location Details</strong>
              <small>Add latitude and longitude.</small>
            </div>
          </div>

          <div className="guidance-step">
            <span>04</span>
            <div>
              <strong>Set Pricing</strong>
              <small>Enter the price per night.</small>
            </div>
          </div>

          <div className="guidance-note">
            <CheckCircle size={18} />
            Double-check your details before saving the property.
          </div>

          {/* Helpful Information */}
          <div className="form-help-section">
            <h4>Listing Checklist</h4>

            <div>
              <Image size={17} />
              <span>High-quality hotel image</span>
            </div>

            <div>
              <MapPin size={17} />
              <span>Correct location coordinates</span>
            </div>

            <div>
              <IndianRupee size={17} />
              <span>Accurate nightly price</span>
            </div>

            <div>
              <ShieldCheck size={17} />
              <span>Complete property details</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default AddHotel;
