"use client"

import { useState, useCallback } from "react"
import type { Track } from "../types/music"

export function useTrackDownload() {
  const [isDownloadingAll, setIsDownloadingAll] = useState(false)

  const downloadTrack = useCallback(async (track: Track) => {
    try {
      const response = await fetch(track.src)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${track.artist} - ${track.title}.mp3`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Download failed:", error)
    }
  }, [])

  const downloadAllTracks = useCallback(
    async (tracks: Track[]) => {
      if (tracks.length === 0) return

      setIsDownloadingAll(true)

      try {
        for (let i = 0; i < tracks.length; i++) {
          const track = tracks[i]
          try {
            await downloadTrack(track)
            // Small delay between downloads
            if (i < tracks.length - 1) {
              await new Promise((resolve) => setTimeout(resolve, 500))
            }
          } catch (error) {
            console.error(`Failed to download ${track.title}:`, error)
          }
        }
      } finally {
        setIsDownloadingAll(false)
      }
    },
    [downloadTrack],
  )

  return {
    isDownloadingAll,
    downloadTrack,
    downloadAllTracks,
  }
}
