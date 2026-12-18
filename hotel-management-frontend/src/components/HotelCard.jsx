
import { useState } from "react";
import { Link } from "react-router-dom";
import "./HotelCard.css";
import { MapPin, IndianRupee, Pencil, Trash2, Eye } from "lucide-react";
import { getHotelImage } from "../utils/imageHelper";

function HotelCard({ hotel, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false);

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const fallbackImage = getHotelImage(null, hotel.id);

  const imageUrl = imageFailed
    ? fallbackImage
    : getHotelImage(hotel.image, hotel.id);

  return (
    <article className="listing-hotel-card">
      <div className="listing-hotel-image">
        <img
          src={imageUrl}
          alt={`${hotel.title} hotel`}
          loading="eager"
          onError={(event) => {
            if (!imageFailed) {
              setImageFailed(true);
            } else {
              event.currentTarget.style.display = "none";
            }
          }}
        />

        <span className="hotel-card-category">Premium Stay</span>

        <div className="hotel-image-overlay">
          <Link to={`/hotels/${hotel.id}`} className="view-hotel-btn">
            <Eye size={17} />
            View Details
          </Link>
        </div>
      </div>

      <div className="listing-hotel-content">
        <h3>{hotel.title}</h3>

        <p className="listing-location">
          <MapPin size={15} />
          {hotel.latitude != null && hotel.longitude != null
            ? `${hotel.latitude}, ${hotel.longitude}`
            : "Location not added"}
        </p>

        <p className="listing-description">
          {hotel.description
            ? hotel.description.length > 105
              ? `${hotel.description.substring(0, 105)}...`
              : hotel.description
            : "Discover a comfortable and memorable stay."}
        </p>

        <div className="hotel-card-price">
          <span>Starting from</span>
          <strong>
            <IndianRupee size={17} />
            {formatPrice(hotel.price)}
          </strong>
          <small>/ night</small>
        </div>

        <div className="listing-card-actions">
          <Link
            to={`/edit-hotel/${hotel.id}`}
            className="edit-hotel-btn"
          >
            <Pencil size={15} />
            Edit
          </Link>

          <button
            type="button"
            className="delete-hotel-btn"
            onClick={() => onDelete && onDelete(hotel)}
          >
            <Trash2 size={15} />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;
