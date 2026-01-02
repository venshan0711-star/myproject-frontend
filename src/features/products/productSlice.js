import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMoviesAPI } from "./productAPI";

export const fetchMovies = createAsyncThunk(
  "movies/fetchMovies",
  async () => {
    return await fetchMoviesAPI();
  }
);

const productSlice = createSlice({
  name: "movies",
  initialState: {
    items: [],
    status: "idle",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default productSlice.reducer;
