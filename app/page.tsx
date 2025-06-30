"use client"

import { useState } from "react"
import MusicPlayer from "../music-player"
import { HomePage } from "../components/home-page"
import type { Track } from "../types/music"

export default function Page() {
  const [currentView, setCurrentView] = useState<"home" | "player">("home")
  const [selectedSong, setSelectedSong] = useState<Track | null>(null)

  const navigateToPlayer = () => {
    setCurrentView("player")
  }

  const navigateToHome = () => {
    setCurrentView("home")
  }

  const handlePlaySong = (song: Track) => {
    setSelectedSong(song)
    // You could integrate this with the music player's playlist
  }

  if (currentView === "player") {
    return <MusicPlayer onNavigateToHome={navigateToHome} />
  }

  return <HomePage onNavigateToPlayer={navigateToPlayer} onPlaySong={handlePlaySong} />
}
