"use client"

import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { Chart } from "../data/home-data"

interface FeaturedChartsProps {
  charts: Chart[]
  onOpenChart?: (chart: Chart) => void
}

export function FeaturedCharts({ charts, onOpenChart }: FeaturedChartsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-white">Featured Charts</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {charts.map((chart) => (
          <Card
            key={chart.id}
            className="bg-white/5 hover:bg-white/10 transition-all duration-300 border-0 group cursor-pointer"
            onClick={() => onOpenChart?.(chart)}
          >
            <CardContent className="p-4">
              <div className="relative mb-3">
                <img
                  src={chart.image || "/placeholder.svg"}
                  alt={chart.name}
                  className="w-full aspect-square object-cover rounded-lg"
                  crossOrigin="anonymous"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute bottom-2 right-2 bg-green-500 hover:bg-green-600 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                >
                  <Play className="w-4 h-4 ml-0.5" />
                </Button>
              </div>
              <h3 className="font-medium text-white truncate">{chart.name}</h3>
              <p className="text-sm text-white/70 truncate mb-1">{chart.description}</p>
              <p className="text-xs text-white/50">{chart.tracks} tracks</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
