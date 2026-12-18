
import { useState } from "react";

const API_URL = "http://localhost:5000";

function AddHotel({ onHotelAdded, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    latitude: "",
    longitude: "",
    price: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      setError("Please select a valid image file.");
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
      setLoading(true);

      const response = await fetch(`${API_URL}/api/hotels`, {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add hotel.");
      }

      alert("Hotel added successfully!");

      setFormData({
        title: "",
        description: "",
        latitude: "",
        longitude: "",
        price: "",
      });

      setImage(null);
      setPreview("");

      if (onHotelAdded) {
        onHotelAdded();
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-hotel-page">
      <div className="add-hotel-heading">
        <div>
          <h2>Add New Hotel</h2>
          <p>Enter your property details below.</p>
        </div>

        <button type="button" className="cancel-button" onClick={onCancel}>
          ← Back to Dashboard
        </button>
      </div>

      <form className="hotel-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>Property Information</h3>
          <p>Provide basic information about your hotel.</p>

          <div className="form-group">
            <label>Hotel Title *</label>
            <input
              type="text"
              name="title"
              placeholder="Enter hotel name"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe your hotel..."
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
          <p>Enter the geographical coordinates of your property.</p>

          <div className="form-row">
            <div className="form-group">
              <label>Latitude</label>
              <input
                type="number"
                step="any"
                name="latitude"
                placeholder="13.0827"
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
                placeholder="80.2707"
                value={formData.longitude}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Pricing Details</h3>
          <p>Set the nightly price for your property.</p>

          <div className="form-group">
            <label>Price per Night (₹) *</label>
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              placeholder="Enter price"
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
            disabled={loading}
          >
            {loading ? "Saving..." : "＋ Save Hotel"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddHotel;
