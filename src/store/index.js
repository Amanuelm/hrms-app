import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from './slices/employeeSlice';
import jobReducer from './slices/jobSlice';

export const store = configureStore({
  reducer: {
    employees: employeeReducer,
    jobs: jobReducer,
  },
});
