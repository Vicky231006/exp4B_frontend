import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import MovieGrid from './components/MovieGrid';
import AddMovieModal from './components/AddMovieModal';
import EditMovieModal from './components/EditMovieModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Toast from './components/Toast';

const API_URL = 'http://localhost:5000';

function App() {
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [deletingMovie, setDeletingMovie] = useState(null);
  const [ratingFilter, setRatingFilter] = useState('all');
  const [toast, setToast] = useState(null);

  // Load theme preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('cinereco-theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Fetch movies from API
  const fetchMovies = useCallback(async () => {
    setLoading(true);
    try {
      const url = ratingFilter === 'all' 
        ? `${API_URL}/movies`
        : `${API_URL}/movies?rating=${ratingFilter}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        setFilteredMovies(data.data);
        // Save to localStorage
        localStorage.setItem('cinereco-movies', JSON.stringify(data.data));
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
      showToast('Failed to load movies', 'error');
    } finally {
      setLoading(false);
    }
  }, [ratingFilter]);

  // Load movies from localStorage on mount, fall back to API if not available
  useEffect(() => {
    const savedMovies = localStorage.getItem('cinereco-movies');
    if (savedMovies) {
      try {
        const parsedMovies = JSON.parse(savedMovies);
        setFilteredMovies(parsedMovies);
        setLoading(false);
      } catch (error) {
        console.error('Error loading saved movies:', error);
        fetchMovies();
      }
    } else {
      fetchMovies();
    }
  }, [fetchMovies]);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('cinereco-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('cinereco-theme', 'light');
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddMovie = async (movieData) => {
    try {
      const response = await fetch(`${API_URL}/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movieData)
      });

      const data = await response.json();
      
      if (data.success) {
        const updatedMovies = [...filteredMovies, data.data];
        setFilteredMovies(updatedMovies);
        localStorage.setItem('cinereco-movies', JSON.stringify(updatedMovies));
        setShowAddModal(false);
        showToast('🍿 Movie Added Successfully!', 'success');
      }
    } catch (error) {
      console.error('Error adding movie:', error);
      showToast('Failed to add movie', 'error');
    }
  };

  const handleEditMovie = async (movieData) => {
    try {
      const response = await fetch(`${API_URL}/movies/${editingMovie.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(movieData)
      });

      const data = await response.json();
      
      if (data.success) {
        const updatedMovies = filteredMovies.map(m => 
          m.id === editingMovie.id ? data.data : m
        );
        setFilteredMovies(updatedMovies);
        localStorage.setItem('cinereco-movies', JSON.stringify(updatedMovies));
        setShowEditModal(false);
        setEditingMovie(null);
        showToast('🎬 Movie Updated Successfully!', 'success');
      }
    } catch (error) {
      console.error('Error updating movie:', error);
      showToast('Failed to update movie', 'error');
    }
  };

  const handleDeleteMovie = async () => {
    try {
      const response = await fetch(`${API_URL}/movies/${deletingMovie.id}`, {
        method: 'DELETE'
      });

      const data = await response.json();
      
      if (data.success) {
        const updatedMovies = filteredMovies.filter(m => m.id !== deletingMovie.id);
        setFilteredMovies(updatedMovies);
        localStorage.setItem('cinereco-movies', JSON.stringify(updatedMovies));
        setShowDeleteModal(false);
        setDeletingMovie(null);
        showToast('🗑️ Movie Deleted!', 'success');
      }
    } catch (error) {
      console.error('Error deleting movie:', error);
      showToast('Failed to delete movie', 'error');
    }
  };

  const openEditModal = (movie) => {
    setEditingMovie(movie);
    setShowEditModal(true);
  };

  const openDeleteModal = (movie) => {
    setDeletingMovie(movie);
    setShowDeleteModal(true);
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300">
        <Navbar
          isDarkMode={isDarkMode}
          onToggleTheme={toggleTheme}
          ratingFilter={ratingFilter}
          onFilterChange={setRatingFilter}
          onAddMovie={() => setShowAddModal(true)}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin">
                <div className="w-12 h-12 border-4 border-accent-green border-t-transparent rounded-full"></div>
              </div>
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="text-6xl mb-4">🎬</div>
              <h2 className="text-2xl font-bold text-light-text dark:text-dark-text mb-2">
                No movies found
              </h2>
              <p className="text-light-muted dark:text-dark-muted mb-4">
                {ratingFilter !== 'all' 
                  ? 'Try adjusting your rating filter'
                  : 'Add your first movie to get started!'}
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-2 bg-accent-green text-white rounded-lg font-medium hover:shadow-glow transition-shadow"
              >
                Add Movie
              </button>
            </div>
          ) : (
            <MovieGrid
              movies={filteredMovies}
              onEdit={openEditModal}
              onDelete={openDeleteModal}
            />
          )}
        </main>

        {/* Modals */}
        {showAddModal && (
          <AddMovieModal
            onClose={() => setShowAddModal(false)}
            onSubmit={handleAddMovie}
          />
        )}

        {showEditModal && editingMovie && (
          <EditMovieModal
            movie={editingMovie}
            onClose={() => {
              setShowEditModal(false);
              setEditingMovie(null);
            }}
            onSubmit={handleEditMovie}
          />
        )}

        {showDeleteModal && deletingMovie && (
          <DeleteConfirmModal
            movie={deletingMovie}
            onConfirm={handleDeleteMovie}
            onCancel={() => {
              setShowDeleteModal(false);
              setDeletingMovie(null);
            }}
          />
        )}

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
