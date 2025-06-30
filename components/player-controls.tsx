"use client"

import { Button } from "@/components/ui/button"
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react"

interface PlayerControlsProps {
  isPlaying: boolean
  isShuffled: boolean
  isRepeating: boolean
  onPlayPause: () => void
  onPrevious: () => void
  onNext: () => void
  onToggleShuffle: () => void
  onToggleRepeat: () => void
}

export function PlayerControls({
  isPlaying,
  isShuffled,
  isRepeating,
  onPlayPause,
  onPrevious,
  onNext,
  onToggleShuffle,
  onToggleRepeat,
}: PlayerControlsProps) {
  return (
    <div className="flex items-center justify-center space-x-4 mb-6">
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleShuffle}
        className={`text-white hover:bg-white/20 ${isShuffled ? "text-green-400" : ""}`}
      >
        <Shuffle className="w-5 h-5" />
      </Button>

      <Button variant="ghost" size="icon" onClick={onPrevious} className="text-white hover:bg-white/20">
        <SkipBack className="w-6 h-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={onPlayPause}
        className="w-14 h-14 text-white hover:bg-white/20 bg-white/10"
      >
        {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
      </Button>

      <Button variant="ghost" size="icon" onClick={onNext} className="text-white hover:bg-white/20">
        <SkipForward className="w-6 h-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleRepeat}
        className={`text-white hover:bg-white/20 ${isRepeating ? "text-green-400" : ""}`}
      >
        <Repeat className="w-5 h-5" />
      </Button>
    </div>
  )
}
