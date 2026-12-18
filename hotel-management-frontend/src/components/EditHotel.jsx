
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000";

function EditHotel({ hotelId, onHotelUpdated, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    latitude: "",
    longitude: "",
    price: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await fetch(`${API_URL}/api/hotels`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to fetch hotels.");
        }

        const hotel = result.hotels.find(
          (item) => String(item.id) === String(hotelId)
        );

        if (!hotel) {
          throw new Error("Hotel not found.");
        }

        setFormData({
          title: hotel.title || "",
          description: hotel.description || "",
          latitude: hotel.latitude ?? "",
          longitude: hotel.longitude ?? "",
          price: hotel.price ?? "",
        });

        if (hotel.image) {
          const imagePath = hotel.image.replace(/\\/g, "/");
          setPreview(
            imagePath.startsWith("http")
              ? imagePath
              : `${API_URL}/${imagePath.replace(/^\/+/, "")}`
          );
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHotel();
  }, [hotelId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim() || !formData.price) {
      setError("Hotel title and price are required.");
      return;
    }

    if (Number(formData.price) < 0) {
      setError("Price cannot be negative.");
      return;
    }

    const data = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    if (image) {
      data.append("image", image);
    }

    try {
      setSaving(true);

      const response = await fetch(
        `${API_URL}/api/hotels/${hotelId}`,
        {
          method: "PUT",
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update hotel.");
      }

      alert("Hotel updated successfully!");
      onHotelUpdated();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Loading hotel details...</p>;
  }

  return (
    <div className="add-hotel-page">
      <div className="add-hotel-heading">
        <div>
          <h2>Edit Hotel</h2>
          <p>Update your property details below.</p>
        </div>

        <button
          type="button"
          className="cancel-button"
          onClick={onCancel}
        >
          ← Back to Hotels
        </button>
      </div>

      <form className="hotel-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Property Information</h3>
          <p>Update basic information about your hotel.</p>

          <div className="form-group">
            <label>Hotel Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Hotel Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Hotel preview" />
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h3>Location Details</h3>
          <p>Update your hotel's geographical coordinates.</p>

          <div className="form-row">
            <div className="form-group">
              <label>Latitude</label>
              <input
                type="number"
                step="any"
                name="latitude"
                value={formData.latitude}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Longitude</label>
              <input
                type="number"
                step="any"
                name="longitude"
                value={formData.longitude}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Pricing Details</h3>

          <div className="form-group">
            <label>Price per Night (₹) *</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit-button"
            disabled={saving}
          >
            {saving ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditHotel;
