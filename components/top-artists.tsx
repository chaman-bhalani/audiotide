"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { Artist } from "../data/home-data"

interface TopArtistsProps {
  artists: Artist[]
  onSelectArtist?: (artist: Artist) => void
}

export function TopArtists({ artists, onSelectArtist }: TopArtistsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Top Artists</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {artists.map((artist) => (
          <Card
            key={artist.id}
            className="bg-white/5 hover:bg-white/10 transition-all duration-300 border-0 group cursor-pointer"
            onClick={() => onSelectArtist?.(artist)}
          >
            <CardContent className="p-4 text-center">
              <div className="mb-3">
                <img
                  src={artist.image || "/placeholder.svg"}
                  alt={artist.name}
                  className="w-full aspect-square object-cover rounded-full mx-auto"
                  crossOrigin="anonymous"
                />
              </div>
              <h3 className="font-medium text-white truncate">{artist.name}</h3>
              <p className="text-sm text-white/70">{artist.followers} followers</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
