import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from './slices/employeeSlice';
import jobReducer from './slices/jobSlice';
import attendanceReducer from './slices/attendanceSlice';
import leaveReducer from './slices/leaveSlice';
import payrollReducer from './slices/payrollSlice';
import onboardingReducer from './slices/onboardingSlice';

export const store = configureStore({
  reducer: {
    employees: employeeReducer,
    jobs: jobReducer,
    attendance: attendanceReducer,
    leave: leaveReducer,
    payroll: payrollReducer,
    onboarding: onboardingReducer,
  },
});
