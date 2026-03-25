import React, { useState, useEffect, useRef } from 'react';

function MovieCard({ movie, onEdit, onDelete }) {
  const [showActions, setShowActions] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(false);
  const imageRef = useRef(null);

  // Lazy load image when it comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsImageVisible(true);
          // Stop observing after image is visible
          if (imageRef.current) {
            observer.unobserve(imageRef.current);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (imageRef.current) {
        observer.unobserve(imageRef.current);
      }
    };
  }, []);

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-lg">
            {i < rating ? '⭐' : '☆'}
          </span>
        ))}
        <span className="text-sm font-medium text-light-muted dark:text-dark-muted ml-2">
          {rating}/5
        </span>
      </div>
    );
  };

  const getPosterUrl = () => {
    if (movie.imageUrl && !imageError) {
      return movie.imageUrl;
    }
    return null;
  };

  return (
    <div
      className="group animate-slide-up"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="relative h-full rounded-2xl overflow-hidden bg-light-card dark:bg-dark-card shadow-light dark:shadow-none border border-gray-100 dark:border-gray-800 hover:shadow-light-lg dark:hover:shadow-glow-dark transition-all duration-300 hover:scale-105">
        {/* Poster Section */}
        <div 
          ref={imageRef}
          className="relative h-56 bg-gradient-to-br from-accent-green/20 to-accent-green-dark/20 dark:from-accent-green-dark/30 dark:to-accent-green/20 flex items-center justify-center overflow-hidden"
        >
          {isImageVisible && getPosterUrl() ? (
            <img
              src={getPosterUrl()}
              alt={movie.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 animate-fade-in"
            />
          ) : !isImageVisible && getPosterUrl() ? (
            // Placeholder while loading
            <div className="w-full h-full bg-gray-300 dark:bg-gray-700 animate-pulse" />
          ) : (
            <div className="absolute inset-0 opacity-10 dark:opacity-5 text-white text-9xl flex items-center justify-center">
              🎬
            </div>
          )}

          {/* Recommendation Badge */}
          <div
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-white transition-all duration-200 ${
              movie.recommended
                ? 'bg-green-500 shadow-lg'
                : 'bg-red-500 shadow-lg'
            }`}
          >
            {movie.recommended ? '✓ Recommended' : '✗ Not Recommended'}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 relative z-10">
          {/* Title */}
          <h3 className="text-lg font-bold text-light-text dark:text-dark-text mb-2 line-clamp-2 leading-tight">
            {movie.title}
          </h3>

          {/* Genre */}
          <p className="text-sm text-light-muted dark:text-dark-muted mb-3">
            {movie.genre}
          </p>

          {/* Rating Stars */}
          <div className="mb-4">
            {renderStars(movie.rating)}
          </div>

          {/* Action Buttons */}
          <div
            className={`flex gap-2 transition-all duration-200 ${
              showActions ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <button
              onClick={() => onEdit(movie)}
              className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors duration-200"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(movie)}
              className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors duration-200"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
