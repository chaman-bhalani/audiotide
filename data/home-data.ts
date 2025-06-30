import type { Track } from "../types/music"

export interface Artist {
  id: number
  name: string
  image: string
  followers: string
}

export interface RadioStation {
  id: number
  name: string
  description: string
  image: string
  listeners: string
}

export interface Chart {
  id: number
  name: string
  description: string
  image: string
  tracks: number
}

export const trendingSongs: Track[] = [
  {
    id: 101,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    artwork: "https://picsum.photos/300/300?random=101",
  },
  {
    id: 102,
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    duration: "2:54",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    artwork: "https://picsum.photos/300/300?random=102",
  },
  {
    id: 103,
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration: "3:23",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    artwork: "https://picsum.photos/300/300?random=103",
  },
  {
    id: 104,
    title: "Good 4 U",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    duration: "2:58",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    artwork: "https://picsum.photos/300/300?random=104",
  },
  {
    id: 105,
    title: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    album: "F*CK LOVE 3",
    duration: "2:21",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    artwork: "https://picsum.photos/300/300?random=105",
  },
]

export const topArtists: Artist[] = [
  {
    id: 1,
    name: "Taylor Swift",
    image: "https://picsum.photos/200/200?random=201",
    followers: "89.2M",
  },
  {
    id: 2,
    name: "Drake",
    image: "https://picsum.photos/200/200?random=202",
    followers: "75.8M",
  },
  {
    id: 3,
    name: "Ariana Grande",
    image: "https://picsum.photos/200/200?random=203",
    followers: "68.4M",
  },
  {
    id: 4,
    name: "Ed Sheeran",
    image: "https://picsum.photos/200/200?random=204",
    followers: "62.1M",
  },
  {
    id: 5,
    name: "Billie Eilish",
    image: "https://picsum.photos/200/200?random=205",
    followers: "58.9M",
  },
]

export const popularRadio: RadioStation[] = [
  {
    id: 1,
    name: "Today's Top Hits",
    description: "The biggest songs right now",
    image: "https://picsum.photos/300/300?random=301",
    listeners: "2.1M",
  },
  {
    id: 2,
    name: "RapCaviar",
    description: "New music and big tracks",
    image: "https://picsum.photos/300/300?random=302",
    listeners: "1.8M",
  },
  {
    id: 3,
    name: "Pop Rising",
    description: "The next generation of pop",
    image: "https://picsum.photos/300/300?random=303",
    listeners: "1.2M",
  },
  {
    id: 4,
    name: "Chill Hits",
    description: "Kick back to the best new and recent chill hits",
    image: "https://picsum.photos/300/300?random=304",
    listeners: "980K",
  },
]

export const featuredCharts: Chart[] = [
  {
    id: 1,
    name: "Global Top 50",
    description: "The most played songs globally",
    image: "https://picsum.photos/300/300?random=401",
    tracks: 50,
  },
  {
    id: 2,
    name: "Viral 50",
    description: "The most viral tracks right now",
    image: "https://picsum.photos/300/300?random=402",
    tracks: 50,
  },
  {
    id: 3,
    name: "New Music Friday",
    description: "The best new music, updated every Friday",
    image: "https://picsum.photos/300/300?random=403",
    tracks: 100,
  },
  {
    id: 4,
    name: "Rock Classics",
    description: "The greatest rock songs of all time",
    image: "https://picsum.photos/300/300?random=404",
    tracks: 75,
  },
]
