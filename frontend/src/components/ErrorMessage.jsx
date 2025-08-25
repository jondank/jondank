import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ 
  message = 'Something went wrong', 
  onRetry, 
  showRetry = true,
  variant = 'default' 
}) => {
  const variants = {
    default: 'bg-red-50 text-red-800 border-red-200',
    dark: 'bg-red-900/20 text-red-400 border-red-800',
  };

  return (
    <div className={`border rounded-lg p-6 text-center ${variants[variant]}`}>
      <div className="flex items-center justify-center mb-4">
        <AlertCircle size={24} />
      </div>
      <h3 className="font-medium mb-2">Error</h3>
      <p className="mb-4 text-sm opacity-90">{message}</p>
      {showRetry && onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg border border-current hover:bg-current hover:bg-opacity-10 transition-colors"
        >
          <RefreshCw size={16} className="mr-2" />
          Try Again
        </button>
      )}
    </div>
  );
};

export const ErrorCard = ({ error, onRetry }) => (
  <div className="bg-gray-900 rounded-lg p-8">
    <ErrorMessage 
      message={error} 
      onRetry={onRetry} 
      variant="dark" 
    />
  </div>
);

export const ErrorSection = ({ error, onRetry }) => (
  <div className="py-20">
    <div className="max-w-md mx-auto">
      <ErrorMessage 
        message={error} 
        onRetry={onRetry} 
        variant="dark" 
      />
    </div>
  </div>
);

export default ErrorMessage;