"use client"

import { useState } from "react"
import { MoreVertical, Heart, Download, Minus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { Track } from "../types/music"
import { TrackArtwork } from "./track-artwork"

interface TrackItemProps {
  track: Track
  isCurrentTrack: boolean
  isLiked: boolean
  isPendingRemoval: boolean
  isRemoving: boolean
  pendingRemovalExists: boolean
  onTrackSelect: () => void
  onToggleLike: (trackId: number) => void
  onDownload: (track: Track) => void
  onStartRemoval: (trackId: number) => void
  onConfirmRemoval: (trackId: number) => void
  onCancelRemoval: () => void
}

export function TrackItem({
  track,
  isCurrentTrack,
  isLiked,
  isPendingRemoval,
  isRemoving,
  pendingRemovalExists,
  onTrackSelect,
  onToggleLike,
  onDownload,
  onStartRemoval,
  onConfirmRemoval,
  onCancelRemoval,
}: TrackItemProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleTrackClick = () => {
    // Don't allow track selection if in removal state or menu is open
    if (pendingRemovalExists || isMenuOpen) return
    onTrackSelect()
  }

  const handleMenuAction = (action: () => void) => {
    action()
    setIsMenuOpen(false)
  }

  // Show confirmation UI if pending removal
  if (isPendingRemoval) {
    return (
      <div className="relative rounded-lg overflow-hidden">
        <div className="w-full overflow-hidden">
          <div className="flex items-center justify-center p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
            <div className="text-center">
              <p className="text-white mb-3">Remove "{track.title}"?</p>
              <div className="flex items-center justify-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onConfirmRemoval(track.id)}
                  className="bg-red-500/80 text-white hover:bg-red-600/80 border border-red-400/50"
                >
                  Remove
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onCancelRemoval}
                  className="bg-white/20 text-white hover:bg-white/30 border border-white/30"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`relative rounded-lg transition-all duration-700 ease-out overflow-hidden ${
        isRemoving
          ? "opacity-0 transform -translate-x-full scale-95 max-h-0 py-0 my-0"
          : "max-h-24 opacity-100 transform translate-x-0 scale-100"
      }`}
      style={{
        contain: "layout style paint",
        width: "100%",
        maxWidth: "100%",
      }}
    >
      <div className="w-full overflow-hidden">
        <div
          onClick={handleTrackClick}
          className={`group flex items-center p-3 cursor-pointer transition-all duration-300 w-full ${
            isCurrentTrack ? "bg-white/15 shadow-lg" : "hover:bg-white/8"
          } ${pendingRemovalExists && !isPendingRemoval ? "opacity-50" : ""}`}
        >
          {/* Remove button area - desktop only */}
          <div className="w-10 flex justify-center items-center flex-shrink-0 hidden sm:flex">
            {isPendingRemoval ? (
              /* Confirmation buttons - vertically aligned */
              <div className="flex flex-col items-center space-y-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    onConfirmRemoval(track.id)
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
            ) : (
              /* Remove button - translucent and round */
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation()
                  onStartRemoval(track.id)
                }}
                className="opacity-0 group-hover:opacity-100 transition-all duration-200 text-white/80 hover:text-red-400 bg-white/10 hover:bg-red-500/20 w-8 h-8 rounded-full backdrop-blur-sm"
              >
                <Minus className="w-4 h-4" />
              </Button>
            )}
          </div>

          {/* Track content - shifts right only on hover and when remove is clicked (desktop) */}
          <div
            className={`flex items-center space-x-3 flex-1 min-w-0 transition-transform duration-200 overflow-hidden ${
              isPendingRemoval || (pendingRemovalExists === null && "group-hover:translate-x-2")
                ? "sm:transform sm:translate-x-2"
                : ""
            }`}
          >
            <TrackArtwork src={track.artwork} alt={`${track.title} by ${track.artist}`} size="sm" />
            <div className="flex-1 min-w-0 overflow-hidden">
              <p className={`font-medium truncate ${isCurrentTrack ? "text-green-400" : "text-white"}`}>
                {track.title}
              </p>
              <p className="text-sm text-white/70 truncate">{track.artist}</p>
              {track.album && <p className="text-xs text-white/50 truncate">{track.album}</p>}
            </div>

            {/* Desktop actions */}
            <div className="hidden sm:flex items-center space-x-2 flex-shrink-0">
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

            {/* Mobile duration - always visible */}
            <span className="text-xs text-white/60 flex-shrink-0 min-w-[3rem] text-right sm:hidden">
              {track.duration}
            </span>
          </div>

          {/* Three dots menu - mobile only */}
          <div className="flex-shrink-0 ml-2 sm:hidden">
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200 h-8 w-8"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-zinc-800/95 backdrop-blur-xl border-white/10 text-white">
                <DropdownMenuItem
                  onClick={() => handleMenuAction(() => onToggleLike(track.id))}
                  className="hover:bg-white/10 focus:bg-white/10"
                >
                  {isLiked ? "Unlike" : "Like"} Track
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleMenuAction(() => onDownload(track))}
                  className="hover:bg-white/10 focus:bg-white/10"
                >
                  Download Track
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleMenuAction(() => onStartRemoval(track.id))}
                  className="hover:bg-red-500/20 focus:bg-red-500/20 text-red-400"
                >
                  Remove from Playlist
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  )
}
