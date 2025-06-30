"use client"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, VolumeX } from "lucide-react"

interface PlayerControlsWithVolumeProps {
  isPlaying: boolean
  isShuffled: boolean
  isRepeating: boolean
  volume: number[]
  isMuted: boolean
  onPlayPause: () => void
  onPrevious: () => void
  onNext: () => void
  onToggleShuffle: () => void
  onToggleRepeat: () => void
  onVolumeChange: (value: number[]) => void
  onToggleMute: () => void
}

export function PlayerControlsWithVolume({
  isPlaying,
  isShuffled,
  isRepeating,
  volume,
  isMuted,
  onPlayPause,
  onPrevious,
  onNext,
  onToggleShuffle,
  onToggleRepeat,
  onVolumeChange,
  onToggleMute,
}: PlayerControlsWithVolumeProps) {
  return (
    <div className="mb-6">
      {/* Main controls row */}
      <div className="flex items-center justify-between mb-3">
        {/* Left side - empty for spacing on larger screens */}
        <div className="flex-1 hidden sm:block"></div>

        {/* Center - Main controls */}
        <div className="flex items-center space-x-2 flex-1 sm:flex-none justify-center">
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
            className="w-14 h-14 text-white hover:bg-white/20 bg-white/10 mx-2"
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

        {/* Right side - Volume (desktop only) */}
        <div className="flex-1 justify-end items-center space-x-2 min-w-0 hidden sm:flex">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleMute}
            className="text-white hover:bg-white/20 flex-shrink-0"
          >
            {isMuted || volume[0] === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </Button>
          <div className="w-20 flex-shrink-0">
            <Slider
              value={isMuted ? [0] : volume}
              max={100}
              step={1}
              onValueChange={onVolumeChange}
              className="w-full [&>span:first-child]:bg-white/30 [&_[role=slider]]:bg-white [&_[role=slider]]:border-white [&>span:first-child_span]:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Volume controls below play button (mobile only) */}
      <div className="flex items-center justify-start space-x-3 sm:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleMute}
          className="text-white hover:bg-white/20 flex-shrink-0"
        >
          {isMuted || volume[0] === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
        <div className="w-32 flex-shrink-0">
          <Slider
            value={isMuted ? [0] : volume}
            max={100}
            step={1}
            onValueChange={onVolumeChange}
            className="w-full [&>span:first-child]:bg-white/30 [&_[role=slider]]:bg-white [&_[role=slider]]:border-white [&>span:first-child_span]:bg-white"
          />
        </div>
      </div>
    </div>
  )
}
