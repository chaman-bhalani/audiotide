"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Navbar } from "./components/navbar"
import { useAudioPlayer } from "./hooks/use-audio-player"
import { usePlaylist } from "./hooks/use-playlist"
import { useVolumeControl } from "./hooks/use-volume-control"
import { useFavorites } from "./hooks/use-favorites"
import { TrackInfoWithLike } from "./components/track-info-with-like"
import { ProgressBar } from "./components/progress-bar"
import { PlayerControlsWithVolume } from "./components/player-controls-with-volume"
import { Playlist } from "./components/playlist"
import { sampleTracks } from "./data/tracks"

interface MusicPlayerProps {
  onNavigateToHome?: () => void
}

export default function MusicPlayer({ onNavigateToHome }: MusicPlayerProps) {
  const [sidebarVisible, setSidebarVisible] = useState(true)
  const playlist = usePlaylist(sampleTracks)
  const currentTrack = playlist.getCurrentTrack()
  const audioPlayer = useAudioPlayer(currentTrack?.src || "")
  const volumeControl = useVolumeControl(audioPlayer.audioRef)
  const favorites = useFavorites()

  // Handle track end
  useEffect(() => {
    const audio = audioPlayer.audioRef.current
    if (!audio || !currentTrack) return

    const handleTrackEnd = () => {
      if (playlist.playlistState.isRepeating) {
        audioPlayer.play()
      } else {
        playlist.nextTrack()
      }
    }

    audio.addEventListener("ended", handleTrackEnd)
    return () => audio.removeEventListener("ended", handleTrackEnd)
  }, [audioPlayer.audioRef, playlist.playlistState.isRepeating, playlist.nextTrack, currentTrack])

  // Handle track changes
  useEffect(() => {
    if (!currentTrack) return

    const wasPlaying = audioPlayer.playerState.isPlaying
    audioPlayer.reset()

    if (wasPlaying) {
      requestAnimationFrame(() => {
        audioPlayer.play()
      })
    }
  }, [currentTrack])

  const handlePlayPause = () => {
    if (audioPlayer.playerState.isPlaying) {
      audioPlayer.pause()
    } else {
      audioPlayer.play()
    }
  }

  const handleTrackSelect = (index: number) => {
    const wasPlaying = audioPlayer.playerState.isPlaying
    playlist.setCurrentTrack(index)

    if (wasPlaying) {
      requestAnimationFrame(() => {
        audioPlayer.play()
      })
    }
  }

  const handleDownloadCurrentTrack = async () => {
    if (!currentTrack) return

    try {
      const response = await fetch(currentTrack.src)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${currentTrack.artist} - ${currentTrack.title}.mp3`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Download failed:", error)
    }
  }

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible)
  }

  // Show empty state if no tracks
  if (!currentTrack || playlist.tracks.length === 0) {
    return (
      <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex flex-col overflow-hidden">
        {/* Fixed Navbar */}
        <div className="flex-shrink-0">
          <Navbar
            onNavigateToHome={onNavigateToHome}
            showBackButton={true}
            currentView="player"
            onToggleSidebar={toggleSidebar}
            showSidebarToggle={true}
            sidebarVisible={sidebarVisible}
          />
        </div>

        {/* Main layout with optional sidebar */}
        <div className="flex flex-1 overflow-hidden">
          {/* Collapsible Sidebar */}
          <div
            className={`transition-all duration-300 ease-in-out ${sidebarVisible ? "w-64" : "w-0"} flex-shrink-0 overflow-hidden`}
          >
            {/* Empty sidebar for player page - could add mini playlist here */}
            <div className="w-64 h-full bg-black/95 backdrop-blur-xl border-r border-white/10 p-6">
              <div className="text-white/70 text-sm">
                <p>Player Sidebar</p>
                <p className="text-xs mt-2">Quick controls and info could go here</p>
              </div>
            </div>
          </div>

          {/* Full Width Scrollable Content */}
          <div className="flex-1 overflow-y-auto scrollbar-hide">
            <div className="w-full p-4 space-y-6">
              <Card className="bg-gradient-to-br from-purple-900/80 via-blue-900/70 to-indigo-900/60 backdrop-blur-xl shadow-2xl border-0 max-w-4xl mx-auto">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-bold text-white mb-4">No tracks available</h2>
                  <p className="text-white/70">Add some songs to your playlist to start listening!</p>
                </CardContent>
              </Card>

              <div className="max-w-4xl mx-auto">
                <Playlist
                  tracks={playlist.tracks}
                  currentTrackIndex={playlist.playlistState.currentTrack}
                  isPlaying={false}
                  favorites={favorites.favorites}
                  onTrackSelect={handleTrackSelect}
                  onToggleFavorite={favorites.toggleFavorite}
                  onRemoveTrack={playlist.removeTrack}
                  onShufflePlaylist={playlist.shufflePlaylist}
                  isFavorite={favorites.isFavorite}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex flex-col overflow-hidden">
      {/* Fixed Navbar */}
      <div className="flex-shrink-0">
        <Navbar
          onNavigateToHome={onNavigateToHome}
          showBackButton={true}
          currentView="player"
          onToggleSidebar={toggleSidebar}
          showSidebarToggle={true}
          sidebarVisible={sidebarVisible}
        />
      </div>

      {/* Main layout with optional sidebar */}
      <div className="flex flex-1 overflow-hidden">
        {/* Collapsible Sidebar */}
        <div
          className={`transition-all duration-300 ease-in-out ${sidebarVisible ? "w-64" : "w-0"} flex-shrink-0 overflow-hidden`}
        >
          {/* Empty sidebar for player page - could add mini playlist here */}
          <div className="w-64 h-full bg-black/95 backdrop-blur-xl border-r border-white/10 p-6">
            <div className="text-white/70 text-sm">
              <p>Player Sidebar</p>
              <p className="text-xs mt-2">Quick controls and info could go here</p>
            </div>
          </div>
        </div>

        {/* Full Width Scrollable Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="w-full p-4 space-y-6">
            <audio ref={audioPlayer.audioRef} src={currentTrack.src} preload="metadata" />

            {/* Main Player */}
            <Card className="bg-gradient-to-br from-purple-900/80 via-blue-900/70 to-indigo-900/60 backdrop-blur-xl shadow-2xl border-0 max-w-4xl mx-auto">
              <CardContent className="p-8">
                <TrackInfoWithLike
                  track={currentTrack}
                  isLiked={favorites.isFavorite(currentTrack.id)}
                  onToggleLike={() => favorites.toggleFavorite(currentTrack.id)}
                  onDownload={handleDownloadCurrentTrack}
                />

                <ProgressBar
                  currentTime={audioPlayer.playerState.currentTime}
                  duration={audioPlayer.playerState.duration}
                  onSeek={audioPlayer.seek}
                />

                <PlayerControlsWithVolume
                  isPlaying={audioPlayer.playerState.isPlaying}
                  isShuffled={playlist.playlistState.isShuffled}
                  isRepeating={playlist.playlistState.isRepeating}
                  volume={volumeControl.volume}
                  isMuted={volumeControl.isMuted}
                  onPlayPause={handlePlayPause}
                  onPrevious={playlist.previousTrack}
                  onNext={playlist.nextTrack}
                  onToggleShuffle={playlist.toggleShuffle}
                  onToggleRepeat={playlist.toggleRepeat}
                  onVolumeChange={volumeControl.changeVolume}
                  onToggleMute={volumeControl.toggleMute}
                />
              </CardContent>
            </Card>

            <div className="max-w-4xl mx-auto">
              <Playlist
                tracks={playlist.tracks}
                currentTrackIndex={playlist.playlistState.currentTrack}
                isPlaying={audioPlayer.playerState.isPlaying}
                favorites={favorites.favorites}
                onTrackSelect={handleTrackSelect}
                onToggleFavorite={favorites.toggleFavorite}
                onRemoveTrack={playlist.removeTrack}
                onShufflePlaylist={playlist.shufflePlaylist}
                isFavorite={favorites.isFavorite}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
