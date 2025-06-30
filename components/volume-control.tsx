"use client"

import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Volume2, VolumeX } from "lucide-react"

interface VolumeControlProps {
  volume: number[]
  isMuted: boolean
  onVolumeChange: (value: number[]) => void
  onToggleMute: () => void
}

export function VolumeControl({ volume, isMuted, onVolumeChange, onToggleMute }: VolumeControlProps) {
  return (
    <div className="flex items-center space-x-3">
      <Button variant="ghost" size="icon" onClick={onToggleMute} className="text-white hover:bg-white/20">
        {isMuted || volume[0] === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </Button>
      <Slider
        value={isMuted ? [0] : volume}
        max={100}
        step={1}
        onValueChange={onVolumeChange}
        className="w-32 [&>span:first-child]:bg-white/30 [&_[role=slider]]:bg-white [&_[role=slider]]:border-white [&>span:first-child_span]:bg-white"
      />
    </div>
  )
}
