"use client"

import { useState, useCallback } from "react"

export function useTrackRemoval() {
  const [pendingRemoval, setPendingRemoval] = useState<number | null>(null)
  const [removingTrack, setRemovingTrack] = useState<number | null>(null)

  const startRemoval = useCallback((trackId: number) => {
    setPendingRemoval(trackId)
  }, [])

  const confirmRemoval = useCallback((trackId: number, onRemove: (id: number) => void) => {
    setRemovingTrack(trackId)
    setPendingRemoval(null)

    // Start removal animation
    setTimeout(() => {
      onRemove(trackId)
      setRemovingTrack(null)
    }, 600)
  }, [])

  const cancelRemoval = useCallback(() => {
    setPendingRemoval(null)
  }, [])

  return {
    pendingRemoval,
    removingTrack,
    startRemoval,
    confirmRemoval,
    cancelRemoval,
  }
}
