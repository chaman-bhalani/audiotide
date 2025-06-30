"use client"

import { Button } from "@/components/ui/button"
import { Shuffle, DownloadCloud } from "lucide-react"

interface PlaylistStatsProps {
  totalPlaytime: string
  filteredCount: number
  totalCount: number
  isDownloadingAll: boolean
  onShuffle: () => void
  onDownloadAll: () => void
}

export function PlaylistStats({
  totalPlaytime,
  filteredCount,
  totalCount,
  isDownloadingAll,
  onShuffle,
  onDownloadAll,
}: PlaylistStatsProps) {
  return (
    <div className="mb-4 pb-3 border-b border-white/10">
      {/* Single horizontal line with space-between alignment */}
      <div className="flex items-center justify-between">
        {/* Left side - Playlist stats */}
        <div className="text-left">
          <p className="text-white/70 text-sm">{totalPlaytime}</p>
          {filteredCount !== totalCount && (
            <p className="text-white/50 text-xs mt-1">
              Showing {filteredCount} of {totalCount} tracks
            </p>
          )}
        </div>

        {/* Right side - Action buttons */}
        {totalCount > 0 && (
          <div className="flex items-center space-x-3">
            <Button
              onClick={onShuffle}
              variant="ghost"
              size="icon"
              className="text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
              title="Shuffle Playlist"
            >
              <Shuffle className="w-4 h-4" />
            </Button>

            <Button
              onClick={onDownloadAll}
              disabled={isDownloadingAll}
              variant="ghost"
              size="icon"
              className="text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              title={isDownloadingAll ? "Downloading..." : "Download All"}
            >
              <DownloadCloud className={`w-4 h-4 ${isDownloadingAll ? "animate-pulse" : ""}`} />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
