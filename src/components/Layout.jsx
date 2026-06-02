import React, { useState, useRef, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const BurgerIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const BellIcon = () => (
  <svg
    className="w-6 h-6 text-blue-500"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
    />
  </svg>
);

export default function Layout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const location = useLocation();

  const displayName = 'HR Admin';
  const displayRole = 'Administrator';

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const pathnames = location.pathname.split('/').filter((x) => x);
  const breadcrumbs = pathnames.length > 0 
    ? pathnames.map((value) => value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' '))
    : ['Dashboard'];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="bg-white h-14 flex items-center px-4 border-b border-gray-200 flex-shrink-0 z-50">
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="sm:hidden p-1 rounded-md text-gray-600 hover:bg-gray-100"
          >
            <BurgerIcon />
          </button>

          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
            W
          </div>

          <div className="flex items-center gap-2 overflow-hidden">
            <span className="text-blue-600 font-bold text-lg tracking-tight">
              WINSSAS
            </span>

            <nav className="hidden md:flex items-center text-[13px] text-gray-400 whitespace-nowrap overflow-hidden">
              <span className="mx-1 text-gray-300">›</span>
              <span className="hover:text-gray-600 cursor-default uppercase">
                HRMS
              </span>
              {breadcrumbs.map((name, index) => (
                <div key={index} className="flex items-center">
                  <span className="mx-1 text-gray-300">›</span>
                  <span
                    className={
                      index === breadcrumbs.length - 1
                        ? 'text-gray-500 font-medium'
                        : ''
                    }
                  >
                    {name}
                  </span>
                </div>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative">
            <select
              className="appearance-none border border-gray-300 rounded px-3 py-1 text-xs font-medium text-gray-600 bg-white hover:border-gray-400 cursor-pointer focus:outline-none"
              defaultValue="en"
            >
              <option value="en">EN</option>
              <option value="am">AM</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
              <svg className="h-3 w-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          <button className="relative p-1 hover:bg-gray-100 rounded-full transition-colors">
            <BellIcon />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-3 ml-2 border-l pl-5 border-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <div className="text-right hidden sm:block">
                <div className="text-[13px] font-semibold text-gray-800 leading-tight">
                  {displayName}
                </div>
                <div className="text-[11px] text-gray-400 font-medium leading-tight uppercase">
                  {displayRole}
                </div>
              </div>
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpi364tIkgPur1tY635TzHpOfWlDKbpiBazOwuMO2Qo2VG1W0fVcX2vz9mh39G5sqHAl5YUeEFSq-eimZzVn7XcqBJd1_9cNtIQmoOISQsf1ZK56NQXF08dZlkpjC87M_Nmvx9061IfW1yyU9vex6SDq7w1ZDFF2C-6KCmateTZmeikb-C5lt5apwWQwHPAsNO4kI8AuvXRLHlDyLtCdhtQrS2UiW_TpJ1AJMW7BixpalfWm74ibrP3xhuMkFtELYZdSVObPCfZ_Bf" 
                alt="Profile" 
                className="w-9 h-9 rounded-full object-cover shadow-sm ring-2 ring-white"
              />
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpi364tIkgPur1tY635TzHpOfWlDKbpiBazOwuMO2Qo2VG1W0fVcX2vz9mh39G5sqHAl5YUeEFSq-eimZzVn7XcqBJd1_9cNtIQmoOISQsf1ZK56NQXF08dZlkpjC87M_Nmvx9061IfW1yyU9vex6SDq7w1ZDFF2C-6KCmateTZmeikb-C5lt5apwWQwHPAsNO4kI8AuvXRLHlDyLtCdhtQrS2UiW_TpJ1AJMW7BixpalfWm74ibrP3xhuMkFtELYZdSVObPCfZ_Bf" 
                      alt="Profile" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-semibold text-gray-800">{displayName}</div>
                      <div className="text-xs text-gray-400 uppercase">{displayRole}</div>
                    </div>
                  </div>
                </div>
                <div className="px-2 py-1">
                  <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors duration-150">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden sm:block w-64 border-r border-gray-200 bg-white flex-shrink-0">
          <Sidebar />
        </aside>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-30 sm:hidden bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <aside
          className={`fixed top-0 left-0 h-full w-64 bg-white z-40 transform transition-transform duration-300 ease-in-out sm:hidden
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <Sidebar />
        </aside>

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
