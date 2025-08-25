import React from 'react';

const LoadingSpinner = ({ size = 'medium', color = 'white' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
  };

  const colorClasses = {
    white: 'border-white border-t-transparent',
    black: 'border-black border-t-transparent',
    gray: 'border-gray-400 border-t-transparent',
  };

  return (
    <div className={`animate-spin rounded-full border-2 ${sizeClasses[size]} ${colorClasses[color]}`}></div>
  );
};

export const LoadingCard = () => (
  <div className="bg-gray-900 rounded-lg overflow-hidden animate-pulse">
    <div className="aspect-square bg-gray-700"></div>
    <div className="p-6">
      <div className="h-4 bg-gray-700 rounded mb-2"></div>
      <div className="h-3 bg-gray-700 rounded w-2/3 mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-3 bg-gray-700 rounded w-1/3"></div>
        <div className="h-3 bg-gray-700 rounded w-1/4"></div>
      </div>
    </div>
  </div>
);

export const LoadingSection = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-20">
    <LoadingSpinner size="large" />
    <p className="text-gray-400 mt-4">{message}</p>
  </div>
);

export const LoadingGrid = ({ count = 8 }) => (
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
    {Array.from({ length: count }).map((_, index) => (
      <LoadingCard key={index} />
    ))}
  </div>
);

export default LoadingSpinner;