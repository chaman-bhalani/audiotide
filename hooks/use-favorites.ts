"use client"

import { useState, useCallback } from "react"

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  const toggleFavorite = useCallback((trackId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(trackId)) {
        newFavorites.delete(trackId)
      } else {
        newFavorites.add(trackId)
      }
      return newFavorites
    })
  }, [])

  const isFavorite = useCallback(
    (trackId: number) => {
      return favorites.has(trackId)
    },
    [favorites],
  )

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  }
}
