"use client"

import { Music, Heart, Clock, Plus, List } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SidebarProps {
  onNavigateToPlayer?: () => void
}

export function Sidebar({ onNavigateToPlayer }: SidebarProps) {
  return (
    <aside className="w-64 h-full bg-black/95 backdrop-blur-xl border-r border-white/10 p-6 overflow-hidden">
      <div className="space-y-6 h-full flex flex-col">
        {/* Your Library */}
        <div className="flex-shrink-0">
          <h2 className="text-white font-semibold text-lg mb-4">Your Library</h2>
          <div className="space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <Music className="w-4 h-4 mr-3" />
              Now Playing
            </Button>
            <Button variant="ghost" className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10">
              <Heart className="w-4 h-4 mr-3" />
              Liked Songs
            </Button>
            <Button variant="ghost" className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10">
              <Clock className="w-4 h-4 mr-3" />
              Recently Played
            </Button>
          </div>
        </div>

        {/* Playlists */}
        <div className="flex-1 min-h-0">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-medium">Playlists</h3>
            <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10 h-6 w-6">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="space-y-2 overflow-y-auto scrollbar-hide h-full">
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              My Playlist #1
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Favorites
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Workout Mix
            </Button>
            {/* Add more playlist items to demonstrate scrolling */}
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Chill Vibes
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Road Trip
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Study Music
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Party Mix
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Throwback Hits
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
              onClick={onNavigateToPlayer}
            >
              <List className="w-4 h-4 mr-3" />
              Indie Discoveries
            </Button>
          </div>
        </div>
      </div>
    </aside>
  )
}
