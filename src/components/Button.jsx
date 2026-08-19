import React from 'react';

export default function Button({
  children,
  variant = 'primary', // 'primary', 'secondary', 'emergency', 'outline', 'ghost', 'success'
  size = 'md', // 'sm', 'md', 'lg'
  icon: Icon,
  fullWidth = false,
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-xl transition-all select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs gap-1.5 min-h-[36px]",
    md: "px-4 py-2.5 text-sm gap-2 min-h-[44px]",
    lg: "px-6 py-3.5 text-base gap-2.5 min-h-[50px]",
  }[size];

  const variantStyles = {
    primary: "bg-teal-600 hover:bg-teal-700 text-white shadow-sm focus-visible:ring-teal-600",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 focus-visible:ring-slate-400",
    emergency: "bg-red-600 hover:bg-red-700 text-white shadow-sm focus-visible:ring-red-600 active:scale-[0.98]",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm focus-visible:ring-emerald-600",
    outline: "bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 focus-visible:ring-teal-600",
    ghost: "bg-transparent hover:bg-slate-100 text-slate-700 focus-visible:ring-slate-400",
  }[variant];

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${widthStyle} ${className}`}
      {...props}
    >
      {Icon && <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />}
      <span>{children}</span>
    </button>
  );
}
