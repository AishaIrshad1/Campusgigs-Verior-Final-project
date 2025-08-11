import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Moon, Sun } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('dg_dark') === '1');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('dg_dark', dark ? '1' : '0');
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#0b1020] border-b border-gray-100 dark:border-white/10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-blue-600 dark:text-blue-400 tracking-tight"
        >
          CampusGigs
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6">
          <NavLink
            to="/services"
            className={({ isActive }) =>
              `transition-colors duration-200 ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400 font-semibold text-base'
                  : 'text-gray-700 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium text-base'
              }`
            }
          >
            Explore
          </NavLink>

          <NavLink
            to="/post"
            className="text-gray-700 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400 font-medium text-base transition-colors duration-200"
          >
            Post a Service
          </NavLink>

          {user && (
            <>
              <NavLink
                to="/dashboard"
                className="text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 font-medium text-base transition-colors duration-200"
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/favorites"
                className="text-gray-700 dark:text-gray-300 hover:text-yellow-500 dark:hover:text-yellow-400 font-medium text-base transition-colors duration-200"
              >
                Favorites
              </NavLink>
            </>
          )}
        </nav>

        {/* Right-side buttons */}
        <div className="ml-auto flex items-center gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            aria-label="Toggle Dark Mode"
          >
            {dark ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-gray-600 dark:text-gray-300" />
            )}
          </button>

          {/* Auth buttons */}
          {!user ? (
            <>
              <Link
                to="/login"
                className="btn btn-outline text-xs px-3 py-1 rounded-md border border-gray-300 dark:border-gray-600 
                           hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary text-xs px-3 py-1 rounded-md bg-indigo-600 text-white hover:bg-indigo-500 transition-colors duration-200"
              >
                Join Now
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full" />
              <span className="hidden sm:block text-sm font-medium">{user.username}</span>
              <button
                className="btn btn-outline text-xs px-3 py-1 rounded-md border border-gray-300 dark:border-gray-600 
                           hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
