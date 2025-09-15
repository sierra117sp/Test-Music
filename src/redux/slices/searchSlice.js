import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchSongs = createAsyncThunk(
  'search/fetchSongs',
  async (searchTerm, thunkAPI) => {
    try {
      const response = await fetch(`http://localhost:4000/api/searchalbum?s=${encodeURIComponent(searchTerm)}`);
      if (!response.ok) {
        throw new Error('No se pudo conectar con la API');
      }
      const data = await response.json();
      console.log('API response:', data);
    // El endpoint retorna álbumes
    return Array.isArray(data.album) ? data.album : [];
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || 'Error al buscar canciones');
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    results: [],
    loading: false,
    error: null,
  },
  reducers: {
    resetResults: (state) => {
      state.results = [];
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.results = action.payload;
        state.loading = false;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;
