"use client"

import { useMemo } from "react"
import type { Track } from "../types/music"

export function usePlaylistStats(tracks: Track[]) {
  const totalPlaytime = useMemo(() => {
    const totalSeconds = tracks.reduce((total, track) => {
      const [minutes, seconds] = track.duration.split(":").map(Number)
      return total + minutes * 60 + seconds
    }, 0)

    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    const songCount = tracks.length
    const songText = songCount === 1 ? "song" : "songs"

    if (hours > 0) {
      return `${songCount} ${songText}, ${hours} hour${hours !== 1 ? "s" : ""} ${minutes} min ${seconds} sec`
    } else if (minutes > 0) {
      return `${songCount} ${songText}, ${minutes} min ${seconds} sec`
    } else {
      return `${songCount} ${songText}, ${seconds} sec`
    }
  }, [tracks])

  return {
    totalPlaytime,
    trackCount: tracks.length,
  }
}
