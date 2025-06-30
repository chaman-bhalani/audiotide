"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface PlaylistHeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function PlaylistHeader({ searchQuery, onSearchChange }: PlaylistHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-xl font-semibold text-white">Playlist</h3>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
        <Input
          placeholder="Search tracks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/60 focus:border-white/30 focus:bg-white/10"
        />
      </div>
    </div>
  )
}
