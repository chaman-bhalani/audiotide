"use client"

import { Heart, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TrackArtwork } from "./track-artwork"
import type { Track } from "../types/music"

interface TrackInfoWithLikeProps {
  track: Track
  isLiked: boolean
  onToggleLike: () => void
  onDownload: () => void
}

export function TrackInfoWithLike({ track, isLiked, onToggleLike, onDownload }: TrackInfoWithLikeProps) {
  return (
    <div className="mb-6">
      {/* Track Info */}
      <div className="flex items-center space-x-6 mb-4">
        <TrackArtwork src={track.artwork} alt={`${track.title} by ${track.artist}`} size="md" className="shadow-lg" />
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-1">{track.title}</h2>
          <p className="text-white/80 text-lg">{track.artist}</p>
          {track.album && <p className="text-white/60 text-sm">{track.album}</p>}
        </div>
      </div>

      {/* Like and Download Buttons */}
      <div className="flex justify-between items-center">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleLike}
          className={`transition-all duration-200 ${
            isLiked ? "text-red-500 hover:text-red-400" : "text-white/60 hover:text-white"
          } hover:bg-white/10`}
        >
          <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onDownload}
          className="text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
        >
          <Download className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
