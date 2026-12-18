
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    Accept: "application/json",
  },
});

export const getHotels = async (params = {}) => {
  const { search, ...otherParams } = params;

  const response = await API.get("/hotels", {
    params: {
      ...otherParams,
      ...(search ? { title: search } : {}),
    },
  });

  return response.data;
};

export const getHotelById = async (id) => {
  const response = await API.get(`/hotels/${id}`);
  return response.data.hotel;
};

export const addHotel = async (hotelData) => {
  const response = await API.post("/hotels", hotelData);
  return response.data;
};

export const updateHotel = async (id, hotelData) => {
  const response = await API.put(`/hotels/${id}`, hotelData);
  return response.data;
};

export const deleteHotel = async (id) => {
  const response = await API.delete(`/hotels/${id}`);
  return response.data;
};

export default API;
