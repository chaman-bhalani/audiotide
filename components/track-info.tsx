import { Music } from "lucide-react"
import type { Track } from "../types/music"

interface TrackInfoProps {
  track: Track
}

export function TrackInfo({ track }: TrackInfoProps) {
  return (
    <div className="flex items-center space-x-6 mb-8">
      <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
        <Music className="w-12 h-12 text-white/80" />
      </div>
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-1">{track.title}</h2>
        <p className="text-white/80 text-lg">{track.artist}</p>
      </div>
    </div>
  )
}
