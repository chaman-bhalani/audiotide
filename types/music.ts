export interface Track {
  id: number
  title: string
  artist: string
  album?: string
  duration: string
  src: string
  artwork?: string // Add artwork URL support
}

export interface PlayerState {
  isPlaying: boolean
  currentTime: number
  duration: number
}

export interface PlaylistState {
  currentTrack: number
  isShuffled: boolean
  isRepeating: boolean
}
