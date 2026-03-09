import React from 'react'

interface LogoProps {
  size?: number
}

export const ParagonLogoSVG: React.FC<LogoProps> = ({ size = 46 }) => (
  <svg width={size} height={size} viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="23" cy="23" r="22" fill="#f0f4f8" stroke="#e0e7ef" strokeWidth="1"/>
    <path d="M23 4 L23 23 L38 32 Z" fill="#F5A623"/>
    <path d="M23 23 L38 32 L23 42 Z" fill="#E8951A"/>
    <path d="M23 4 L8 14 L23 23 Z" fill="#2D5A3D"/>
    <path d="M8 14 L8 32 L23 23 Z" fill="#1B7A4A"/>
    <path d="M8 32 L23 42 L23 23 Z" fill="#6B7280"/>
  </svg>
)