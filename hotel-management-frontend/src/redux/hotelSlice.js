
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  getHotels,
  addHotel,
  updateHotel,
  deleteHotel,
} from "../services/hotelAPI";

export const fetchHotels = createAsyncThunk(
  "hotels/fetchHotels",
  async (params = {}, { rejectWithValue }) => {
    try {
      return await getHotels(params);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const createHotel = createAsyncThunk(
  "hotels/createHotel",
  async (hotelData, { rejectWithValue }) => {
    try {
      return await addHotel(hotelData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const editHotel = createAsyncThunk(
  "hotels/editHotel",
  async ({ id, hotelData }, { rejectWithValue }) => {
    try {
      return await updateHotel(id, hotelData);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

export const removeHotel = createAsyncThunk(
  "hotels/removeHotel",
  async (id, { rejectWithValue }) => {
    try {
      await deleteHotel(id);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message
      );
    }
  }
);

const initialState = {
  hotels: [],
  total: 0,
  loading: false,
  error: null,
  success: false,
};

const hotelSlice = createSlice({
  name: "hotels",
  initialState,

  reducers: {
    clearError: (state) => {
      state.error = null;
    },

    clearSuccess: (state) => {
      state.success = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // FETCH HOTELS
      .addCase(fetchHotels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.loading = false;
        state.hotels = action.payload.hotels || [];
        state.total = action.payload.total || 0;
      })

      .addCase(fetchHotels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to load hotels.";
      })

      // ADD HOTEL
      .addCase(createHotel.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(createHotel.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const newHotel = action.payload.hotel;

        if (newHotel) {
          state.hotels = [
            newHotel,
            ...state.hotels.filter(
              (hotel) => String(hotel.id) !== String(newHotel.id)
            ),
          ];

          state.total += 1;
        }
      })

      .addCase(createHotel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to add hotel.";
      })

      // UPDATE HOTEL
      .addCase(editHotel.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(editHotel.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        const updatedHotel = action.payload.hotel;

        if (updatedHotel) {
          state.hotels = state.hotels.map((hotel) =>
            String(hotel.id) === String(updatedHotel.id)
              ? updatedHotel
              : hotel
          );
        }
      })

      .addCase(editHotel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to update hotel.";
      })

      // DELETE HOTEL
      .addCase(removeHotel.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })

      .addCase(removeHotel.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        state.hotels = state.hotels.filter(
          (hotel) => String(hotel.id) !== String(action.payload)
        );

        state.total = Math.max(0, state.total - 1);
      })

      .addCase(removeHotel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to delete hotel.";
      });
  },
});

export const { clearError, clearSuccess } = hotelSlice.actions;

export default hotelSlice.reducer;
