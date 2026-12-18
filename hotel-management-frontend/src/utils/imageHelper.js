
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/api\/?$/, "");

const hotelImages = Array.from(
  { length: 16 },
  (_, index) => `/hotel-${String(index + 1).padStart(2, "0")}.jpg`
);

export const getHotelImage = (image, id = 1) => {
  if (typeof image === "string" && image.trim()) {
    const imagePath = image.trim();

    // External image URL
    if (/^(https?:|data:|blob:)/i.test(imagePath)) {
      return imagePath;
    }

    // Backend uploaded images
    if (imagePath.startsWith("/uploads/")) {
      return `${API_BASE_URL}${imagePath}`;
    }

    if (imagePath.startsWith("uploads/")) {
      return `${API_BASE_URL}/${imagePath}`;
    }

    // Frontend public folder images
    if (imagePath.startsWith("/hotel-")) {
      return imagePath;
    }

    if (imagePath.startsWith("hotel-")) {
      return `/${imagePath}`;
    }

    // Other frontend public images
    return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  }

  // Default hotel images
  const numericId = Number(id) || 1;

  return hotelImages[
    Math.abs(numericId - 1) % hotelImages.length
  ];
};

export const getAllHotelImages = () => hotelImages;

export default getHotelImage;
