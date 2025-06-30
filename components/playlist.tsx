"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { Track } from "../types/music"
import { usePlaylistSearch } from "../hooks/use-playlist-search"
import { usePlaylistStats } from "../hooks/use-playlist-stats"
import { useTrackRemoval } from "../hooks/use-track-removal"
import { useTrackDownload } from "../hooks/use-track-download"
import { PlaylistHeader } from "./playlist-header"
import { PlaylistStats } from "./playlist-stats"
import { TrackItem } from "./track-item"

interface PlaylistProps {
  tracks: Track[]
  currentTrackIndex: number
  isPlaying: boolean
  favorites: Set<number>
  onTrackSelect: (index: number) => void
  onToggleFavorite: (trackId: number) => void
  onRemoveTrack: (trackId: number) => void
  onShufflePlaylist: () => void
  isFavorite: (trackId: number) => boolean
}

export function Playlist({
  tracks,
  currentTrackIndex,
  isPlaying,
  favorites,
  onTrackSelect,
  onToggleFavorite,
  onRemoveTrack,
  onShufflePlaylist,
  isFavorite,
}: PlaylistProps) {
  const search = usePlaylistSearch(tracks)
  const stats = usePlaylistStats(tracks)
  const removal = useTrackRemoval()
  const download = useTrackDownload()

  const handleTrackSelect = (actualIndex: number) => {
    onTrackSelect(actualIndex)
  }

  const handleConfirmRemoval = (trackId: number) => {
    removal.confirmRemoval(trackId, onRemoveTrack)
  }

  const handleDownloadAll = () => {
    download.downloadAllTracks(tracks)
  }

  return (
    <Card className="bg-gradient-to-b from-zinc-900/95 via-zinc-800/90 to-zinc-900/95 backdrop-blur-xl shadow-2xl border-0 overflow-hidden">
      <CardContent className="p-6 overflow-hidden">
        <PlaylistHeader searchQuery={search.searchQuery} onSearchChange={search.setSearchQuery} />

        <PlaylistStats
          totalPlaytime={stats.totalPlaytime}
          filteredCount={search.filteredTracks.length}
          totalCount={tracks.length}
          isDownloadingAll={download.isDownloadingAll}
          onShuffle={onShufflePlaylist}
          onDownloadAll={handleDownloadAll}
        />

        {/* Track list */}
        <div className="space-y-1 overflow-hidden">
          {search.filteredTracks.map((track) => {
            const actualIndex = tracks.findIndex((t) => t.id === track.id)
            const isCurrentTrack = actualIndex === currentTrackIndex
            const isLiked = isFavorite(track.id)
            const isPendingRemoval = removal.pendingRemoval === track.id
            const isRemoving = removal.removingTrack === track.id

            return (
              <TrackItem
                key={track.id}
                track={track}
                isCurrentTrack={isCurrentTrack}
                isLiked={isLiked}
                isPendingRemoval={isPendingRemoval}
                isRemoving={isRemoving}
                pendingRemovalExists={removal.pendingRemoval !== null}
                onTrackSelect={() => handleTrackSelect(actualIndex)}
                onToggleLike={onToggleFavorite}
                onDownload={download.downloadTrack}
                onStartRemoval={removal.startRemoval}
                onConfirmRemoval={handleConfirmRemoval}
                onCancelRemoval={removal.cancelRemoval}
              />
            )
          })}
        </div>

        {/* Empty states */}
        {tracks.length === 0 && (
          <div className="text-center py-8 text-white/60">
            <p className="text-lg mb-2">Your playlist is empty</p>
            <p className="text-sm">Add some songs to get started!</p>
          </div>
        )}

        {search.filteredTracks.length === 0 && tracks.length > 0 && (
          <div className="text-center py-8 text-white/60">No tracks found matching "{search.searchQuery}"</div>
        )}
      </CardContent>
    </Card>
  )
}
