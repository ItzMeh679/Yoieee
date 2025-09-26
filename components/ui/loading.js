import { Loader } from 'lucide-react';

export const LoadingSpinner = ({ size = "default", className = "" }) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    default: "w-6 h-6", 
    lg: "w-8 h-8"
  };

  return (
    <Loader className={`animate-spin ${sizeClasses[size]} text-red-500 ${className}`} />
  );
};

export const LoadingScreen = ({ message = "Loading..." }) => (
  <div className="flex items-center justify-center min-h-screen bg-black">
    <div className="text-center">
      <LoadingSpinner size="lg" className="mx-auto mb-4 text-red-500 drop-shadow-lg" />
      <p className="text-white animate-pulse">{message}</p>
    </div>
  </div>
);