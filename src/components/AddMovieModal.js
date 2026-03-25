import React, { useState } from 'react';
import Modal from './Modal';

// Image compression utility
const compressImage = (dataUrl, maxWidth = 400, quality = 0.7) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;

      // Scale down if wider than maxWidth
      if (width > maxWidth) {
        height = (maxWidth / width) * height;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      
      // Compress as JPEG with quality setting
      const compressed = canvas.toDataURL('image/jpeg', quality);
      resolve(compressed);
    };
    img.onerror = () => resolve(dataUrl); // Return original if error
  });
};

function AddMovieModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    rating: 5,
    recommended: true,
    imageUrl: ''
  });

  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);
  const [imagePreview, setImagePreview] = useState('');
  const [isCompressing, setIsCompressing] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.genre.trim()) newErrors.genre = 'Genre is required';
    if (formData.rating < 1 || formData.rating > 5) newErrors.rating = 'Rating must be between 1-5';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
      setFormData({ title: '', genre: '', rating: 5, recommended: true, imageUrl: '' });
      setImagePreview('');
      setErrors({});
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? parseInt(value) : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Update preview if it's imageUrl field
    if (name === 'imageUrl') {
      setImagePreview(value);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      const file = files[0];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, imageUrl: 'Please drop an image file' }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, imageUrl: 'Image must be less than 5MB' }));
        return;
      }

      // Read file as data URL
      const reader = new FileReader();
      reader.onload = async (event) => {
        setIsCompressing(true);
        const dataUrl = event.target.result;
        // Compress the image
        const compressed = await compressImage(dataUrl);
        setFormData(prev => ({ ...prev, imageUrl: compressed }));
        setImagePreview(compressed);
        setIsCompressing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Modal onClose={onClose} title="Add New Movie">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Image Preview */}
        {imagePreview && (
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg border-2 border-accent-green"
              onError={() => setImagePreview('')}
            />
            <button
              type="button"
              onClick={() => {
                setImagePreview('');
                setFormData(prev => ({ ...prev, imageUrl: '' }));
              }}
              className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg transition-colors"
            >
              ✕
            </button>
          </div>
        )}

        {/* Image URL Input with Drag-Drop */}
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Movie Poster Image
          </label>
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`p-4 border-2 border-dashed rounded-lg transition-colors ${
              dragActive
                ? 'border-accent-green bg-accent-green/10'
                : 'border-gray-300 dark:border-gray-600'
            }`}
          >
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="Paste image URL or drag & drop image here"
              className="w-full px-4 py-2 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-colors mb-2"
            />
            <p className="text-xs text-light-muted dark:text-dark-muted text-center">
              {isCompressing ? '🔄 Compressing image...' : '💡 Drag & drop an image, paste a URL, or leave empty for placeholder'}
            </p>
          </div>
          {errors.imageUrl && <p className="text-red-500 text-xs mt-1">{errors.imageUrl}</p>}
          
          {/* Image URL Examples */}
          <details className="mt-2 text-xs text-light-muted dark:text-dark-muted">
            <summary className="cursor-pointer hover:text-accent-green">💬 Image URL Examples</summary>
            <div className="mt-2 p-2 bg-light-bg dark:bg-dark-bg rounded text-left space-y-1">
              <p>• TMDB: https://image.tmdb.org/t/p/w500/9gk7adHYeDMNNGP-0np6X1-y6d0.jpg</p>
              <p>• Local: /assets/posters/movie-name.jpg</p>
              <p>• Or just drag & drop your image file!</p>
            </div>
          </details>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Movie Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Inception"
            className="w-full px-4 py-2 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-colors"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        {/* Genre */}
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Genre *
          </label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="e.g., Sci-Fi, Drama"
            className="w-full px-4 py-2 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-green transition-colors"
          />
          {errors.genre && <p className="text-red-500 text-xs mt-1">{errors.genre}</p>}
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
            Rating: {formData.rating}/5
          </label>
          <div className="flex gap-2 mb-2">
            {[1, 2, 3, 4, 5].map(r => (
              <button
                key={r}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, rating: r }))}
                className={`w-10 h-10 rounded-lg font-bold transition-all duration-200 ${
                  formData.rating >= r
                    ? 'bg-accent-green text-white shadow-glow'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <input
            type="range"
            min="1"
            max="5"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full accent-accent-green"
          />
        </div>

        {/* Recommended Toggle */}
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            name="recommended"
            id="recommended"
            checked={formData.recommended}
            onChange={handleChange}
            className="w-4 h-4 rounded accent-accent-green cursor-pointer"
          />
          <label
            htmlFor="recommended"
            className="text-sm font-medium text-light-text dark:text-dark-text cursor-pointer"
          >
            Would you recommend this movie?
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-light-text dark:text-dark-text rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-accent-green hover:shadow-glow text-white rounded-lg font-medium transition-all"
          >
            Add Movie
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddMovieModal;
