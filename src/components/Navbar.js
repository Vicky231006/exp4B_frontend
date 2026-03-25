import React from 'react';

function Navbar({ isDarkMode, onToggleTheme, ratingFilter, onFilterChange, onAddMovie }) {
  return (
    <nav className="sticky top-0 z-50 bg-light-card dark:bg-dark-card shadow-light dark:shadow-none border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🎬</span>
            <span className="text-2xl font-bold text-light-text dark:text-dark-text">
              CineReco
            </span>
          </div>

          {/* Center - Filter Dropdown */}
          <div className="hidden md:flex items-center space-x-4">
            <label className="text-light-muted dark:text-dark-muted text-sm font-medium">
              Filter by Rating:
            </label>
            <select
              value={ratingFilter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="px-4 py-2 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-colors duration-200"
            >
              <option value="all">All Movies</option>
              <option value="1">1+ Stars</option>
              <option value="2">2+ Stars</option>
              <option value="3">3+ Stars</option>
              <option value="4">4+ Stars</option>
              <option value="5">5 Stars</option>
            </select>
          </div>

          {/* Right - Buttons */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-light-bg dark:bg-dark-bg border border-gray-200 dark:border-gray-700 hover:shadow-light dark:hover:shadow-glow-dark transition-all duration-200"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <span className="text-xl">☀️</span>
              ) : (
                <span className="text-xl">🌙</span>
              )}
            </button>

            {/* Add Movie Button */}
            <button
              onClick={onAddMovie}
              className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-accent-green hover:shadow-glow text-white rounded-lg font-medium transition-all duration-200 hover:scale-105"
            >
              <span>+</span>
              <span>Add Movie</span>
            </button>

            {/* Mobile Add Button */}
            <button
              onClick={onAddMovie}
              className="sm:hidden p-2 bg-accent-green hover:shadow-glow text-white rounded-lg font-medium transition-all duration-200"
              title="Add Movie"
            >
              <span>+</span>
            </button>
          </div>
        </div>

        {/* Mobile Filter */}
        <div className="md:hidden pb-3">
          <select
            value={ratingFilter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="w-full px-3 py-2 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent-green"
          >
            <option value="all">All Movies</option>
            <option value="1">1+ Stars</option>
            <option value="2">2+ Stars</option>
            <option value="3">3+ Stars</option>
            <option value="4">4+ Stars</option>
            <option value="5">5 Stars</option>
          </select>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
