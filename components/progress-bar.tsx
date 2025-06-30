"use client"

import { Slider } from "@/components/ui/slider"
import { formatTime } from "../utils/time"

interface ProgressBarProps {
  currentTime: number
  duration: number
  onSeek: (value: number[]) => void
}

export function ProgressBar({ currentTime, duration, onSeek }: ProgressBarProps) {
  return (
    <div className="space-y-2 mb-6">
      <Slider
        value={[currentTime]}
        max={duration || 100}
        step={1}
        onValueChange={onSeek}
        className="w-full [&>span:first-child]:bg-white/30 [&_[role=slider]]:bg-white [&_[role=slider]]:border-white [&>span:first-child_span]:bg-white"
      />
      <div className="flex justify-between text-sm text-white/60">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  )
}
