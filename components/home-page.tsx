"use client"

import { useState } from "react"
import { Navbar } from "./navbar"
import { Sidebar } from "./sidebar"
import { TrendingSongs } from "./trending-songs"
import { TopArtists } from "./top-artists"
import { PopularRadio } from "./popular-radio"
import { FeaturedCharts } from "./featured-charts"
import { trendingSongs, topArtists, popularRadio, featuredCharts } from "../data/home-data"
import type { Track } from "../types/music"
import type { Artist, RadioStation, Chart } from "../data/home-data"

interface HomePageProps {
  onNavigateToPlayer: () => void
  onPlaySong?: (song: Track) => void
}

export function HomePage({ onNavigateToPlayer, onPlaySong }: HomePageProps) {
  const [sidebarVisible, setSidebarVisible] = useState(true)

  const handlePlaySong = (song: Track) => {
    console.log("Playing song:", song.title)
    onPlaySong?.(song)
    onNavigateToPlayer()
  }

  const handleSelectArtist = (artist: Artist) => {
    console.log("Selected artist:", artist.name)
    // Navigate to artist page
  }

  const handlePlayStation = (station: RadioStation) => {
    console.log("Playing radio station:", station.name)
    // Start radio station
  }

  const handleOpenChart = (chart: Chart) => {
    console.log("Opening chart:", chart.name)
    // Navigate to chart page
  }

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible)
  }

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex flex-col overflow-hidden">
      {/* Fixed Navbar */}
      <div className="flex-shrink-0">
        <Navbar
          onNavigateToPlayer={onNavigateToPlayer}
          currentView="home"
          onToggleSidebar={toggleSidebar}
          showSidebarToggle={true}
          sidebarVisible={sidebarVisible}
        />
      </div>

      {/* Main layout with sidebar and content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Collapsible Sidebar */}
        <div
          className={`transition-all duration-300 ease-in-out ${sidebarVisible ? "w-64" : "w-0"} flex-shrink-0 overflow-hidden`}
        >
          <Sidebar onNavigateToPlayer={onNavigateToPlayer} />
        </div>

        {/* Full Width Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="p-6 w-full">
            <div className="w-full space-y-8">
              {/* Welcome Section */}
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-white mb-2">Good evening</h1>
                <p className="text-white/70">Discover new music and enjoy your favorites</p>
              </div>

              {/* Trending Songs */}
              <TrendingSongs songs={trendingSongs} onPlaySong={handlePlaySong} />

              {/* Top Artists */}
              <TopArtists artists={topArtists} onSelectArtist={handleSelectArtist} />

              {/* Popular Radio */}
              <PopularRadio stations={popularRadio} onPlayStation={handlePlayStation} />

              {/* Featured Charts */}
              <FeaturedCharts charts={featuredCharts} onOpenChart={handleOpenChart} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
