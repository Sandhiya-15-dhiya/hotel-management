
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  MapPin,
  IndianRupee,
  ArrowLeft,
  Pencil,
  Navigation,
  Hotel,
  CalendarDays,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

import { getHotelById } from "../services/hotelAPI";
import { getHotelImage } from "../utils/imageHelper";

function HotelDetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [locationLoading, setLocationLoading] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadHotel = async () => {
      try {
        setLoading(true);
        setError("");
        setImageFailed(false);

        const data = await getHotelById(id);

        if (isMounted) setHotel(data);
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Unable to load hotel details.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadHotel();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const getMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      return;
    }

    setLocationLoading(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationLoading(false);
      },
      (err) => {
        setLocationError(
          err.code === 1
            ? "Location permission denied. Please allow location access."
            : err.code === 2
            ? "Your current location is unavailable."
            : "Location request timed out. Please try again."
        );
        setLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  if (loading) {
    return (
      <div className="hotels-loading">
        <RefreshCw size={28} className="loading-spinner" />
        <p>Loading hotel details...</p>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="hotels-empty-state">
        <Hotel size={45} />
        <h2>Hotel Not Found</h2>
        <p>{error || "The requested hotel could not be found."}</p>
        <Link to="/hotels" className="primary-button">
          <ArrowLeft size={17} />
          Back to Hotels
        </Link>
      </div>
    );
  }

  const latitude = Number(hotel.latitude);
  const longitude = Number(hotel.longitude);

  const hasCoordinates =
    hotel.latitude !== null &&
    hotel.latitude !== "" &&
    hotel.longitude !== null &&
    hotel.longitude !== "" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180;

  const mapQuery = hasCoordinates
    ? `${latitude},${longitude}`
    : encodeURIComponent(hotel.title);

  const mapUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  const externalMapUrl = hasCoordinates
    ? `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel.title)}`;

  const fallbackImage = getHotelImage(null, hotel.id);

  const displayedImage = imageFailed
    ? fallbackImage
    : getHotelImage(hotel.image, hotel.id);

  return (
    <div className="hotel-details-page">
      <Helmet>
        <title>{hotel.title} | Stayora Hotel Management</title>
        <meta
          name="description"
          content={
            hotel.description ||
            `Explore ${hotel.title}, view its property details, location and pricing on Stayora.`
          }
        />
        <meta
          name="keywords"
          content={`${hotel.title}, hotel details, hotel location, Stayora`}
        />
        <meta property="og:title" content={`${hotel.title} | Stayora`} />
        <meta
          property="og:description"
          content={hotel.description || `Discover ${hotel.title} on Stayora.`}
        />
        <meta property="og:image" content={displayedImage} />
      </Helmet>

      <div className="details-top-navigation">
        <Link to="/hotels" className="back-to-hotels">
          <ArrowLeft size={18} />
          Back to Hotels
        </Link>

        <Link to={`/edit-hotel/${hotel.id}`} className="primary-button">
          <Pencil size={17} />
          Edit Property
        </Link>
      </div>

      <section className="details-hero">
        <img
          src={displayedImage}
          alt={`${hotel.title} hotel property`}
          onError={() => {
            if (!imageFailed) setImageFailed(true);
          }}
        />

        <div className="details-hero-overlay">
          <span className="details-category">
            <Hotel size={15} />
            HOTEL PROPERTY
          </span>
          <h1>{hotel.title}</h1>
          <p>
            <MapPin size={17} />
            {hasCoordinates
              ? `${latitude}, ${longitude}`
              : "Location details unavailable"}
          </p>
        </div>
      </section>

      <div className="details-content-grid">
        <main className="details-main-content">
          <section className="details-information-card">
            <span className="page-eyebrow">PROPERTY OVERVIEW</span>
            <h2>About This Hotel</h2>
            <p className="details-description">
              {hotel.description ||
                "No description has been added for this property yet."}
            </p>

            <div className="details-information-grid">
              <div className="details-info-item">
                <MapPin size={21} />
                <div>
                  <span>Latitude</span>
                  <strong>{hasCoordinates ? latitude : "Not available"}</strong>
                </div>
              </div>

              <div className="details-info-item">
                <Navigation size={21} />
                <div>
                  <span>Longitude</span>
                  <strong>{hasCoordinates ? longitude : "Not available"}</strong>
                </div>
              </div>

              <div className="details-info-item">
                <CalendarDays size={21} />
                <div>
                  <span>Property ID</span>
                  <strong>#{hotel.id}</strong>
                </div>
              </div>
            </div>
          </section>

          <section className="hotel-map-container">
            <div className="details-section-heading">
              <div>
                <span className="page-eyebrow">EXPLORE LOCATION</span>
                <h2>Hotel Location</h2>
              </div>
              <MapPin size={23} />
            </div>

            {hasCoordinates ? (
              <>
                <iframe
                  title={`${hotel.title} map location`}
                  src={mapUrl}
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <a
                  href={externalMapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="map-external-link"
                >
                  Open in Google Maps
                  <ExternalLink size={16} />
                </a>
              </>
            ) : (
              <p className="map-unavailable">
                Map coordinates have not been added for this property.
              </p>
            )}

            <button
              type="button"
              className="location-button"
              onClick={getMyLocation}
              disabled={locationLoading}
            >
              {locationLoading ? (
                <RefreshCw size={17} className="loading-spinner" />
              ) : (
                <Navigation size={17} />
              )}
              {locationLoading
                ? "Finding your location..."
                : "Find My Current Location"}
            </button>

            {userLocation && (
              <div className="location-result">
                <MapPin size={18} />
                <p>
                  Your location: {userLocation.latitude.toFixed(5)},{" "}
                  {userLocation.longitude.toFixed(5)}
                </p>
              </div>
            )}

            {locationError && (
              <p className="location-error">{locationError}</p>
            )}
          </section>
        </main>

        <aside className="details-sidebar">
          <div className="details-price-card">
            <span>PRICE PER NIGHT</span>
            <h2>
              <IndianRupee size={25} />
              {Number(hotel.price || 0).toLocaleString("en-IN")}
            </h2>
            <p>Listed property price</p>

            <Link
              to={`/edit-hotel/${hotel.id}`}
              className="primary-button details-edit-button"
            >
              <Pencil size={17} />
              Update Hotel
            </Link>
          </div>

          <div className="details-help-card">
            <ShieldCheck size={28} />
            <h3>Property Management</h3>
            <p>
              Keep your hotel description, location and pricing information
              accurate and up to date.
            </p>
            <Link to="/hotels">Explore Other Hotels</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default HotelDetails;
