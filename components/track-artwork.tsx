"use client"

import { useState } from "react"
import { Music } from "lucide-react"

interface TrackArtworkProps {
  src?: string
  alt: string
  size?: "sm" | "md" | "lg"
  className?: string
}

export function TrackArtwork({ src, alt, size = "md", className = "" }: TrackArtworkProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-24 h-24",
    lg: "w-32 h-32",
  }

  const iconSizes = {
    sm: "w-6 h-6",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  if (!src || imageError) {
    return (
      <div
        className={`${sizeClasses[size]} bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center ${className}`}
      >
        <Music className={`${iconSizes[size]} text-white/80`} />
      </div>
    )
  }

  return (
    <div className={`${sizeClasses[size]} relative rounded-lg overflow-hidden ${className}`}>
      {imageLoading && (
        <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <Music className={`${iconSizes[size]} text-white/80 animate-pulse`} />
        </div>
      )}
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          imageLoading ? "opacity-0" : "opacity-100"
        }`}
        onLoad={() => setImageLoading(false)}
        onError={() => {
          setImageError(true)
          setImageLoading(false)
        }}
        crossOrigin="anonymous"
      />
    </div>
  )
}
