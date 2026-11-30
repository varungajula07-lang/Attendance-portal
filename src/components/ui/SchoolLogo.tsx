import React from "react";

interface SchoolLogoProps {
  className?: string;
  variant?: "dark" | "light";
}

export function SchoolLogo({
  className = "h-10 w-10",
  variant = "light",
}: SchoolLogoProps) {
  const shieldFill = variant === "light" ? "#ffffff" : "#0f294a";
  const shieldAccent = variant === "light" ? "#dbeafe" : "#1d4ed8";
  const strokeColor = variant === "light" ? "#0f294a" : "#ffffff";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="School Logo Placeholder"
    >
      <path
        d="M24 4L7 10.5V22.8C7 33.4 14.3 42.1 24 44.5C33.7 42.1 41 33.4 41 22.8V10.5L24 4Z"
        fill={shieldFill}
        stroke={shieldAccent}
        strokeWidth="2.5"
      />
      <path
        d="M15.5 22.5L21 28L33 16.5"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="12" r="2.2" fill={shieldAccent} />
    </svg>
  );
}
