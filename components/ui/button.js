import React from 'react';

const Button = ({ 
  className = '', 
  variant = 'default', 
  size = 'default', 
  children, 
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    default: "bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-red-500/40 border border-red-600 hover:border-red-500",
    outline: "border border-red-500 bg-black/80 hover:bg-red-900/20 text-white hover:text-red-300 hover:border-red-400 hover:shadow-lg hover:shadow-red-500/30",
    ghost: "hover:bg-red-900/20 text-white hover:text-red-300 hover:shadow-lg hover:shadow-red-500/20",
    destructive: "bg-red-700 text-white hover:bg-red-800 shadow-lg hover:shadow-red-600/40 border border-red-700 hover:border-red-600",
    secondary: "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20"
  };

  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-9 px-3 text-sm",
    lg: "h-11 px-8 text-lg",
    icon: "h-10 w-10"
  };

  const classes = [
    baseClasses,
    variants[variant] || variants.default,
    sizes[size] || sizes.default,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
};

export { Button };
export default Button;