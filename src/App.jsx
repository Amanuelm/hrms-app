import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EmployeeDirectory from './pages/EmployeeDirectory';
import LeaveManagement from './pages/LeaveManagement';
import PayrollManagement from './pages/PayrollManagement';
import JobOpenings from './pages/JobOpenings';
import ApplicantPipeline from './pages/ApplicantPipeline';
import OnboardingDashboard from './pages/OnboardingDashboard';
import PerformanceManagement from './pages/PerformanceManagement';
import Attendance from './pages/Attendance';
import Training from './pages/Training';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="employees" element={<EmployeeDirectory />} />
        <Route path="payroll" element={<PayrollManagement />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="leave" element={<LeaveManagement />} />
        <Route path="performance" element={<PerformanceManagement />} />
        <Route path="training" element={<Training />} />
        <Route path="job-openings" element={<JobOpenings />} />
        <Route path="applicant-pipeline" element={<ApplicantPipeline />} />
        <Route path="onboarding" element={<OnboardingDashboard />} />
      </Route>
    </Routes>
  );
}
