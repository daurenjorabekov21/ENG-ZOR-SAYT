import React from 'react'

export default function CustomButton({ variant, src, alt = "rasm", className = "", onClick }) {
  const variantClass =
    variant == "first"
      ? "img-first"
      : variant == "second"
      ? "img-second"
      : "img-third"

  return (
    <img
      src={src}
      alt={alt}
      onClick={onClick}
      loading="lazy"
      className={`img-base ${variantClass} ${className}`}
    />
  )
}