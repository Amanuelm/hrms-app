import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { onboardingApi } from '../../api/mockApi';

export const fetchOnboarding = createAsyncThunk(
  'onboarding/fetchOnboarding',
  async ({ page = 1, pageSize = 10 }) => {
    const response = await onboardingApi.getOnboarding({ page, pageSize });
    return response;
  }
);

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState: {
    list: [],
    totalCount: 0,
    currentPage: 1,
    status: 'idle',
    error: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.currentPage = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOnboarding.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchOnboarding.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.data;
        state.totalCount = action.payload.totalCount;
        state.currentPage = action.payload.page;
      })
      .addCase(fetchOnboarding.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setPage } = onboardingSlice.actions;
export default onboardingSlice.reducer;
