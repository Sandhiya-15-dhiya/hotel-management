
import { useEffect, useRef, useState } from "react";
import {
  Upload,
  ImagePlus,
  X,
  Hotel,
  MapPin,
  IndianRupee,
  FileText,
  Navigation,
} from "lucide-react";
import { getHotelImage } from "../utils/imageHelper";

function HotelForm({
  initialData = null,
  onSubmit,
  loading = false,
  submitText = "Save Hotel",
}) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    latitude: "",
    longitude: "",
    price: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        latitude: initialData.latitude || "",
        longitude: initialData.longitude || "",
        price: initialData.price || "",
      });

      if (initialData.image) {
        setPreview(getHotelImage(initialData.image, initialData.id));
      }
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((previous) => ({
        ...previous,
        image: "Please select a valid image file.",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        image: "Image size must be less than 5 MB.",
      }));
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));

    setErrors((previous) => ({
      ...previous,
      image: "",
    }));
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Hotel name is required.";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Hotel name must contain at least 3 characters.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Please enter a hotel description.";
    }

    if (!formData.price || Number(formData.price) <= 0) {
      newErrors.price = "Enter a valid price greater than zero.";
    }

    if (
      formData.latitude !== "" &&
      (Number(formData.latitude) < -90 ||
        Number(formData.latitude) > 90 ||
        !Number.isFinite(Number(formData.latitude)))
    ) {
      newErrors.latitude = "Latitude must be between -90 and 90.";
    }

    if (
      formData.longitude !== "" &&
      (Number(formData.longitude) < -180 ||
        Number(formData.longitude) > 180 ||
        !Number.isFinite(Number(formData.longitude)))
    ) {
      newErrors.longitude = "Longitude must be between -180 and 180.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const data = new FormData();

    data.append("title", formData.title.trim());
    data.append("description", formData.description.trim());
    data.append("latitude", formData.latitude);
    data.append("longitude", formData.longitude);
    data.append("price", formData.price);

    if (image) {
      data.append("image", image);
    }

    onSubmit(data);
  };

  return (
    <form className="hotel-form" onSubmit={handleSubmit}>
      <div className="form-section-heading">
        <div className="form-section-icon">
          <Hotel size={21} />
        </div>
        <div>
          <h2>Property Information</h2>
          <p>Enter the basic details about your hotel.</p>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="title">
          Hotel Name <span>*</span>
        </label>
        <div className="form-input-wrapper">
          <Hotel size={18} />
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Example: Grand Palace Hotel"
            value={formData.title}
            onChange={handleChange}
          />
        </div>
        {errors.title && <small className="form-error">{errors.title}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="description">
          Hotel Description <span>*</span>
        </label>
        <div className="form-textarea-wrapper">
          <FileText size={18} />
          <textarea
            id="description"
            name="description"
            rows="5"
            placeholder="Describe the hotel, facilities, atmosphere and services..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        {errors.description && (
          <small className="form-error">{errors.description}</small>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="price">
          Price Per Night (₹) <span>*</span>
        </label>
        <div className="form-input-wrapper">
          <IndianRupee size={18} />
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            placeholder="Example: 3500"
            value={formData.price}
            onChange={handleChange}
          />
        </div>
        {errors.price && <small className="form-error">{errors.price}</small>}
      </div>

      <div className="form-section-heading location-form-heading">
        <div className="form-section-icon">
          <MapPin size={21} />
        </div>
        <div>
          <h2>Location Details</h2>
          <p>Add the geographical coordinates of your hotel.</p>
        </div>
      </div>

      <div className="form-two-columns">
        <div className="form-group">
          <label htmlFor="latitude">Latitude</label>
          <div className="form-input-wrapper">
            <Navigation size={18} />
            <input
              id="latitude"
              name="latitude"
              type="number"
              step="any"
              placeholder="13.0827"
              value={formData.latitude}
              onChange={handleChange}
            />
          </div>
          {errors.latitude && (
            <small className="form-error">{errors.latitude}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="longitude">Longitude</label>
          <div className="form-input-wrapper">
            <MapPin size={18} />
            <input
              id="longitude"
              name="longitude"
              type="number"
              step="any"
              placeholder="80.2707"
              value={formData.longitude}
              onChange={handleChange}
            />
          </div>
          {errors.longitude && (
            <small className="form-error">{errors.longitude}</small>
          )}
        </div>
      </div>

      <div className="form-section-heading image-form-heading">
        <div className="form-section-icon">
          <ImagePlus size={21} />
        </div>
        <div>
          <h2>Hotel Cover Image</h2>
          <p>Upload a beautiful photograph of your property.</p>
        </div>
      </div>

      <div
        className="image-upload-area"
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            fileInputRef.current?.click();
          }
        }}
      >
        {preview ? (
          <div className="image-preview-container">
            <img src={preview} alt="Hotel preview" />
            <button
              type="button"
              className="remove-preview-button"
              aria-label="Remove image"
              onClick={(e) => {
                e.stopPropagation();
                removeImage();
              }}
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <div className="image-upload-placeholder">
            <div className="upload-icon">
              <Upload size={28} />
            </div>
            <h3>Upload Hotel Image</h3>
            <p>Click to browse or select an image from your device.</p>
            <span>JPG, PNG, WEBP · Maximum 5 MB</span>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={handleImageChange}
        />
      </div>

      {errors.image && <small className="form-error">{errors.image}</small>}

      <div className="form-submit-area">
        <button
          type="submit"
          className="primary-button form-submit-button"
          disabled={loading}
        >
          {loading ? "Saving..." : submitText}
        </button>
      </div>
    </form>
  );
}

export default HotelForm;
