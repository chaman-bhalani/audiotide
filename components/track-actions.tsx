"use client"

import { Button } from "@/components/ui/button"
import { Heart, Download } from "lucide-react"
import type { Track } from "../types/music"

interface TrackActionsProps {
  track: Track
  isLiked: boolean
  isPendingRemoval: boolean
  onToggleLike: (trackId: number) => void
  onDownload: (track: Track) => void
}

// This component is now replaced by the dropdown menu in TrackItem
// Keeping it for backward compatibility but it's no longer used
export function TrackActions({ track, isLiked, isPendingRemoval, onToggleLike, onDownload }: TrackActionsProps) {
  return (
    <div className="flex items-center space-x-2 flex-shrink-0">
      <Button
        variant="ghost"
        size="icon"
        onClick={(e) => {
          e.stopPropagation()
          onToggleLike(track.id)
        }}
        className={`opacity-0 group-hover:opacity-100 transition-all duration-200 ${
          isLiked ? "opacity-100 text-red-500 hover:text-red-400" : "text-white/60 hover:text-white"
        } hover:bg-white/10 ${isPendingRemoval ? "opacity-0" : ""}`}
      >
        <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
      </Button>
      <span className="text-sm text-white/60 min-w-[3rem] text-right">{track.duration}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={(e) => {
          e.stopPropagation()
          onDownload(track)
        }}
        className={`opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-white/60 hover:text-white hover:bg-white/10 ${
          isPendingRemoval ? "opacity-0" : ""
        }`}
      >
        <Download className="w-4 h-4" />
      </Button>
    </div>
  )
}
