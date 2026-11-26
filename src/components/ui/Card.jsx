import React from "react";

export const Card = ({
  children,
  className = "",
  variant = "default",
  hoverEffect = true,
  onClick,
}) => {
  const baseStyles =
    "rounded-2xl transition-all duration-300 ease-in-out relative overflow-hidden";

  const variants = {
    default:
      "bg-slate-50/80 border border-blue-100/80 shadow-sm text-slate-800",
    glass:
      "bg-blue-50/40 backdrop-blur-md border border-blue-200/50 shadow-lg text-slate-800",
    gradient:
      "bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/40 border border-blue-100 shadow-md text-slate-800",
  };

  const hoverStyles = hoverEffect
    ? "hover:-translate-y-1 hover:shadow-xl hover:border-blue-300 hover:bg-blue-50/60 cursor-pointer"
    : "";

  return (
    <div
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.default} ${hoverStyles} ${className}`}
    >
      <div className="p-6">{children}</div>
    </div>
  );
};
export default Card;