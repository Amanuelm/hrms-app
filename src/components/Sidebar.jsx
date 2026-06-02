import React, { useState } from 'react';
import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { Collapse, Box } from '@mantine/core';
import {
  LayoutDashboard,
  Users,
  Banknote,
  CalendarDays,
  CalendarOff,
  Briefcase,
  KanbanSquare,
  UserPlus,
  TrendingUp,
  GraduationCap
} from 'lucide-react';

const ChevronIcon = ({ open }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

export function Sidebar() {
  const [openedSection, setOpenedSection] = useState(null);
  const location = useLocation();

  const getLinkClass = (to) => {
    const active = location.pathname === to || location.pathname.startsWith(to + '/');
    return `block px-3 py-2 text-sm rounded-md transition-all duration-150 ${
      active ? 'bg-gray-100 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
    }`;
  };

  const navItems = [
    { path: '/', icon: <LayoutDashboard size={18} color="#4f46e5" />, label: 'Dashboard' },
    { path: '/employees', icon: <Users size={18} color="#0d9488" />, label: 'Employee Management' },
    { path: '/payroll', icon: <Banknote size={18} color="#059669" />, label: 'Payroll' },
    { path: '/attendance', icon: <CalendarDays size={18} color="#d97706" />, label: 'Attendance' },
    { path: '/leave', icon: <CalendarOff size={18} color="#e11d48" />, label: 'Leave Management' },
    { path: '/job-openings', icon: <Briefcase size={18} color="#0891b2" />, label: 'Job Openings' },
    { path: '/applicant-pipeline', icon: <KanbanSquare size={18} color="#4338ca" />, label: 'Applicant Pipeline' },
    { path: '/onboarding', icon: <UserPlus size={18} color="#7c3aed" />, label: 'Onboarding' },
    { path: '/performance', icon: <TrendingUp size={18} color="#0f766e" />, label: 'Performance' },
    { path: '/training', icon: <GraduationCap size={18} color="#0284c7" />, label: 'Training' },
  ];

  return (
    <nav className="h-full w-full bg-white border-r border-gray-200 flex flex-col">
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <RouterNavLink
            key={item.path}
            to={item.path}
            className={getLinkClass(item.path)}
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <span>{item.label}</span>
            </div>
          </RouterNavLink>
        ))}
      </div>
    </nav>
  );
}

export default Sidebar;
