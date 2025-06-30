"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import type { PlayerState } from "../types/music"

export function useAudioPlayer(src: string) {
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  })

  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => {
      setPlayerState((prev) => ({ ...prev, currentTime: audio.currentTime }))
    }

    const updateDuration = () => {
      setPlayerState((prev) => ({ ...prev, duration: audio.duration }))
    }

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
    }
  }, [src])

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      await audio.play()
      setPlayerState((prev) => ({ ...prev, isPlaying: true }))
    } catch (err) {
      console.error("Playback failed:", err)
    }
  }, [])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.pause()
    setPlayerState((prev) => ({ ...prev, isPlaying: false }))
  }, [])

  const seek = useCallback((time: number) => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = time
    setPlayerState((prev) => ({ ...prev, currentTime: time }))
  }, [])

  const reset = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.currentTime = 0
    setPlayerState((prev) => ({ ...prev, currentTime: 0, isPlaying: false }))
  }, [])

  return {
    audioRef,
    playerState,
    play,
    pause,
    seek,
    reset,
  }
}
