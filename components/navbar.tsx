"use client"

import { Search, Home, Download, ArrowLeft, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface NavbarProps {
  onNavigateToPlayer?: () => void
  onNavigateToHome?: () => void
  showBackButton?: boolean
  currentView?: "home" | "player"
  onToggleSidebar?: () => void
  showSidebarToggle?: boolean
  sidebarVisible?: boolean
}

export function Navbar({
  onNavigateToPlayer,
  onNavigateToHome,
  showBackButton,
  currentView,
  onToggleSidebar,
  showSidebarToggle = false,
  sidebarVisible = true,
}: NavbarProps) {
  return (
    <nav className="bg-black/95 backdrop-blur-xl border-b border-white/10 px-6 py-4 w-full">
      <div className="flex items-center justify-between w-full">
        {/* Left side - Sidebar Toggle, Logo, and Back Button */}
        <div className="flex items-center space-x-4">
          {showSidebarToggle && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all duration-200"
              title={sidebarVisible ? "Hide sidebar" : "Show sidebar"}
            >
              {sidebarVisible ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          )}
          {showBackButton && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onNavigateToHome}
              className="text-white/70 hover:text-white hover:bg-white/10 hover:scale-105 transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          )}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">M</span>
            </div>
            <span className="text-white font-bold text-xl">MusicApp</span>
          </div>
        </div>

        {/* Center - Home button and Search (only show on home page) */}
        {currentView === "home" && (
          <div className="flex items-center space-x-4 flex-1 max-w-md mx-8">
            <Button
              variant="ghost"
              size="icon"
              className="text-white/70 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full hover:scale-105 transition-all duration-200"
              title="Home"
            >
              <Home className="w-4 h-4" />
            </Button>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
              <Input
                placeholder="Search songs, artists, albums..."
                className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/60 focus:border-white/30 focus:bg-white/10"
              />
            </div>
          </div>
        )}

        {/* Center - Player title (only show on player page) */}
        {currentView === "player" && (
          <div className="flex-1 text-center">
            <h1 className="text-white font-semibold text-lg">Music Player</h1>
          </div>
        )}

        {/* Right side - Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-white/70 hover:text-white hover:scale-105 transition-all duration-200 bg-transparent hover:bg-transparent"
            onClick={onNavigateToPlayer}
          >
            <Download className="w-4 h-4 mr-2" />
            Install App
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white/70 hover:text-white hover:scale-105 transition-all duration-200 bg-transparent hover:bg-transparent"
          >
            Sign Up
          </Button>
          <Button
            size="sm"
            className="bg-white text-black hover:bg-white/90 font-medium rounded-full hover:scale-105 transition-all duration-200"
          >
            Login
          </Button>
        </div>
      </div>
    </nav>
  )
}
