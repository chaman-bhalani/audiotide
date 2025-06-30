"use client"

import { Button } from "@/components/ui/button"
import { Check, Minus } from "lucide-react"

interface TrackRemovalControlsProps {
  trackId: number
  isPendingRemoval: boolean
  onStartRemoval: (trackId: number) => void
  onConfirmRemoval: (trackId: number) => void
  onCancelRemoval: () => void
}

// This component is now replaced by the dropdown menu in TrackItem
// Keeping it for backward compatibility but it's no longer used
export function TrackRemovalControls({
  trackId,
  isPendingRemoval,
  onStartRemoval,
  onConfirmRemoval,
  onCancelRemoval,
}: TrackRemovalControlsProps) {
  if (isPendingRemoval) {
    return (
      <div className="flex flex-col items-center space-y-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation()
            onConfirmRemoval(trackId)
          }}
          className="w-6 h-6 bg-red-500/80 text-white hover:bg-red-600/80 border border-red-400/50 rounded-full"
        >
          <Check className="w-3 h-3" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation()
            onCancelRemoval()
          }}
          className="w-6 h-6 bg-white/20 text-white hover:bg-white/30 border border-white/30 rounded-full"
        >
          <span className="text-xs">×</span>
        </Button>
      </div>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={(e) => {
        e.stopPropagation()
        onStartRemoval(trackId)
      }}
      className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-white/80 hover:text-red-400 bg-white/10 hover:bg-red-500/20 w-8 h-8 rounded-full backdrop-blur-sm"
    >
      <Minus className="w-4 h-4" />
    </Button>
  )
}
