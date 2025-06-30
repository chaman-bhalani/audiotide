"use client"

import type React from "react"

import { useState, useCallback, useRef } from "react"

export function useVolumeControl(audioRef: React.RefObject<HTMLAudioElement>) {
  const [volume, setVolume] = useState([75])
  const [isMuted, setIsMuted] = useState(false)
  const previousVolumeRef = useRef(75)

  const changeVolume = useCallback(
    (value: number[]) => {
      const audio = audioRef.current
      if (!audio) return

      setVolume(value)
      audio.volume = value[0] / 100
      setIsMuted(value[0] === 0)

      if (value[0] > 0) {
        previousVolumeRef.current = value[0]
      }
    },
    [audioRef],
  )

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      const restoreVolume = previousVolumeRef.current
      setVolume([restoreVolume])
      audio.volume = restoreVolume / 100
      setIsMuted(false)
    } else {
      previousVolumeRef.current = volume[0]
      setVolume([0])
      audio.volume = 0
      setIsMuted(true)
    }
  }, [isMuted, volume, audioRef])

  return {
    volume,
    isMuted,
    changeVolume,
    toggleMute,
  }
}
