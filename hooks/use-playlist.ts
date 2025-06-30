"use client"

import { useState, useCallback } from "react"
import type { Track, PlaylistState } from "../types/music"

export function usePlaylist(initialTracks: Track[]) {
  const [tracks, setTracks] = useState<Track[]>(initialTracks)
  const [playlistState, setPlaylistState] = useState<PlaylistState>({
    currentTrack: 0,
    isShuffled: false,
    isRepeating: false,
  })

  const getCurrentTrack = useCallback(() => {
    return tracks[playlistState.currentTrack] || tracks[0]
  }, [tracks, playlistState.currentTrack])

  const setCurrentTrack = useCallback(
    (index: number) => {
      if (index >= 0 && index < tracks.length) {
        setPlaylistState((prev) => ({ ...prev, currentTrack: index }))
      }
    },
    [tracks.length],
  )

  const removeTrack = useCallback(
    (trackId: number) => {
      setTracks((prevTracks) => {
        const trackIndex = prevTracks.findIndex((track) => track.id === trackId)
        if (trackIndex === -1) return prevTracks

        const newTracks = prevTracks.filter((track) => track.id !== trackId)

        // If we removed the currently playing track
        if (trackIndex === playlistState.currentTrack) {
          // If there are tracks after the removed one, stay at same index
          // If we removed the last track, go to previous track
          const newCurrentIndex = trackIndex >= newTracks.length ? Math.max(0, newTracks.length - 1) : trackIndex
          setPlaylistState((prev) => ({ ...prev, currentTrack: newCurrentIndex }))
        } else if (trackIndex < playlistState.currentTrack) {
          // If we removed a track before the current one, adjust current index
          setPlaylistState((prev) => ({ ...prev, currentTrack: prev.currentTrack - 1 }))
        }

        return newTracks
      })
    },
    [playlistState.currentTrack],
  )

  const shufflePlaylist = useCallback(() => {
    setTracks((prevTracks) => {
      if (prevTracks.length <= 1) return prevTracks

      const currentTrack = prevTracks[playlistState.currentTrack]
      const otherTracks = prevTracks.filter((_, index) => index !== playlistState.currentTrack)

      // Shuffle the other tracks
      const shuffledOtherTracks = [...otherTracks].sort(() => Math.random() - 0.5)

      // Put current track at the beginning
      const newTracks = [currentTrack, ...shuffledOtherTracks]

      // Update current track index to 0 since current track is now first
      setPlaylistState((prev) => ({ ...prev, currentTrack: 0 }))

      return newTracks
    })
  }, [playlistState.currentTrack])

  const nextTrack = useCallback(() => {
    const nextIndex = playlistState.isShuffled
      ? Math.floor(Math.random() * tracks.length)
      : playlistState.currentTrack < tracks.length - 1
        ? playlistState.currentTrack + 1
        : 0

    setCurrentTrack(nextIndex)
  }, [playlistState.currentTrack, playlistState.isShuffled, tracks.length, setCurrentTrack])

  const previousTrack = useCallback(() => {
    const prevIndex = playlistState.currentTrack > 0 ? playlistState.currentTrack - 1 : tracks.length - 1
    setCurrentTrack(prevIndex)
  }, [playlistState.currentTrack, tracks.length, setCurrentTrack])

  const toggleShuffle = useCallback(() => {
    setPlaylistState((prev) => ({ ...prev, isShuffled: !prev.isShuffled }))
  }, [])

  const toggleRepeat = useCallback(() => {
    setPlaylistState((prev) => ({ ...prev, isRepeating: !prev.isRepeating }))
  }, [])

  return {
    tracks,
    playlistState,
    getCurrentTrack,
    setCurrentTrack,
    removeTrack,
    shufflePlaylist,
    nextTrack,
    previousTrack,
    toggleShuffle,
    toggleRepeat,
  }
}
