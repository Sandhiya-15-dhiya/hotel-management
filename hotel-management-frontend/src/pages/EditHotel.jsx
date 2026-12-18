
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  CheckCircle,
  Hotel,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import HotelForm from "../components/HotelForm";
import { getHotelById } from "../services/hotelAPI";
import { editHotel } from "../redux/hotelSlice";

function EditHotel() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.hotels);

  const [hotel, setHotel] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadHotel = async () => {
      try {
        setFetching(true);
        setError("");

        const data = await getHotelById(id);

        if (isMounted) {
          setHotel(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || "Unable to load hotel details."
          );
        }
      } finally {
        if (isMounted) {
          setFetching(false);
        }
      }
    };

    loadHotel();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleUpdateHotel = async (hotelData) => {
    setError("");
    setSuccess(false);

    try {
      await dispatch(
        editHotel({
          id,
          hotelData,
        })
      ).unwrap();

      setSuccess(true);

      setTimeout(() => {
        navigate(`/hotels/${id}`);
      }, 1500);
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : err?.message || "Unable to update hotel. Please try again."
      );
    }
  };

  if (fetching) {
    return (
      <div className="hotels-loading">
        <RefreshCw size={28} className="loading-spinner" />
        <p>Loading hotel details...</p>
      </div>
    );
  }

  if (error && !hotel) {
    return (
      <div className="hotels-empty-state">
        <Hotel size={45} />
        <h3>Unable to Load Hotel</h3>
        <p>{error}</p>

        <Link to="/hotels" className="primary-button">
          <ArrowLeft size={17} />
          Back to Hotels
        </Link>
      </div>
    );
  }

  if (!hotel) {
    return null;
  }

  return (
    <div className="add-hotel-page">
      <Helmet>
        <title>Edit {hotel.title} | Stayora</title>
        <meta
          name="description"
          content={`Update ${hotel.title} property information, images, location and pricing using Stayora Hotel Management.`}
        />
        <meta
          name="robots"
          content="noindex, nofollow"
        />
      </Helmet>

      {/* Back Navigation */}
      <div className="page-top-navigation">
        <Link to={`/hotels/${id}`} className="back-link">
          <ArrowLeft size={18} />
          Back to Hotel Details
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

          <h1>Edit Hotel</h1>

          <p>
            Update your hotel information, property images,
            geographical location and pricing details.
          </p>
        </div>
      </section>

      {/* Success Message */}
      {success && (
        <div className="form-success-message">
          <CheckCircle size={22} />

          <div>
            <strong>Hotel Updated Successfully!</strong>
            <p>Your property information has been updated.</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="form-error-message">
          <strong>Unable to update hotel</strong>
          <p>{error}</p>
        </div>
      )}

      {/* Form Layout */}
      <div className="hotel-form-layout">
        <div className="hotel-form-main">
          <div className="form-card-header">
            <div>
              <h2>Update Hotel Information</h2>
              <p>
                Modify the existing details of {hotel.title}.
              </p>
            </div>

            <span className="required-label">
              * Required fields
            </span>
          </div>

          <HotelForm
            initialData={hotel}
            onSubmit={handleUpdateHotel}
            loading={loading}
            submitText="Save Changes"
          />
        </div>

        {/* Guidance Sidebar */}
        <aside className="form-guidance-card">
          <div className="guidance-icon">
            <ShieldCheck size={23} />
          </div>

          <h3>Update Property Details</h3>

          <p>
            Keep your hotel information accurate and up to date
            for a better property management experience.
          </p>

          <div className="guidance-step">
            <span>01</span>
            <div>
              <strong>Review Information</strong>
              <small>Check the existing hotel name and description.</small>
            </div>
          </div>

          <div className="guidance-step">
            <span>02</span>
            <div>
              <strong>Update Images</strong>
              <small>Upload a new property image if required.</small>
            </div>
          </div>

          <div className="guidance-step">
            <span>03</span>
            <div>
              <strong>Verify Location</strong>
              <small>Confirm the latitude and longitude.</small>
            </div>
          </div>

          <div className="guidance-step">
            <span>04</span>
            <div>
              <strong>Update Pricing</strong>
              <small>Review the latest price per night.</small>
            </div>
          </div>

          <div className="guidance-note">
            <CheckCircle size={18} />
            Your existing image will be retained if you do not upload a new one.
          </div>
        </aside>
      </div>
    </div>
  );
}

export default EditHotel;
