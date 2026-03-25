import React from 'react';

function DeleteConfirmModal({ movie, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="relative bg-light-card dark:bg-dark-card rounded-2xl shadow-light-lg dark:shadow-glow-dark max-w-sm w-full mx-4 z-10 animate-slide-up border border-gray-100 dark:border-gray-800">
        <div className="p-6 text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">
            Delete Movie?
          </h2>
          <p className="text-light-muted dark:text-dark-muted mb-6">
            Are you sure you want to delete <strong>"{movie.title}"</strong>? This action cannot be undone.
          </p>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-light-text dark:text-dark-text rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteConfirmModal;
