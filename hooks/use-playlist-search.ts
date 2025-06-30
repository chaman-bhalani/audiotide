"use client"

import { useState, useMemo } from "react"
import type { Track } from "../types/music"

export function usePlaylistSearch(tracks: Track[]) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTracks = useMemo(() => {
    if (!searchQuery.trim()) return tracks

    return tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (track.album && track.album.toLowerCase().includes(searchQuery.toLowerCase())),
    )
  }, [tracks, searchQuery])

  return {
    searchQuery,
    setSearchQuery,
    filteredTracks,
  }
}
