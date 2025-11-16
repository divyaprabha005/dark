import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const PLAYLISTS = [
  {
    id: 'lofi',
    name: 'Lo-Fi Hip Hop',
    emoji: '🎧',
    color: 'from-purple-500 to-pink-500',
    description: 'Chill beats for deep focus'
  },
  {
    id: 'nature',
    name: 'Nature Sounds',
    emoji: '🌲',
    color: 'from-green-500 to-emerald-500',
    description: 'Forest ambience and birds'
  },
  {
    id: 'rain',
    name: 'Rain',
    emoji: '🌧️',
    color: 'from-blue-500 to-cyan-500',
    description: 'Gentle rain for concentration'
  },
  {
    id: 'white',
    name: 'White Noise',
    emoji: '⚪',
    color: 'from-gray-400 to-gray-600',
    description: 'Consistent background sound'
  }
]

// Using placeholder audio URLs - in production, you'd use actual audio files
const AUDIO_SOURCES = {
  lofi: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  nature: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  rain: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  white: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
}

const FocusMusic = () => {
  const [currentPlaylist, setCurrentPlaylist] = useState(PLAYLISTS[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = volume
      const updateTime = () => setCurrentTime(audio.currentTime)
      const updateDuration = () => setDuration(audio.duration)
      
      audio.addEventListener('timeupdate', updateTime)
      audio.addEventListener('loadedmetadata', updateDuration)
      
      return () => {
        audio.removeEventListener('timeupdate', updateTime)
        audio.removeEventListener('loadedmetadata', updateDuration)
      }
    }
  }, [volume])

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleNext = () => {
    const currentIndex = PLAYLISTS.findIndex(p => p.id === currentPlaylist.id)
    const nextIndex = (currentIndex + 1) % PLAYLISTS.length
    setCurrentPlaylist(PLAYLISTS[nextIndex])
    setIsPlaying(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.load()
    }
  }

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          🎵 Focus Music
        </h1>

        {/* Playlist Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {PLAYLISTS.map((playlist) => (
            <motion.button
              key={playlist.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setCurrentPlaylist(playlist)
                setIsPlaying(false)
                if (audioRef.current) {
                  audioRef.current.pause()
                  audioRef.current.load()
                }
              }}
              className={`p-4 rounded-xl ${
                currentPlaylist.id === playlist.id
                  ? `bg-gradient-to-br ${playlist.color} text-white shadow-lg`
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              } transition-all`}
            >
              <div className="text-3xl mb-2">{playlist.emoji}</div>
              <div className="font-semibold text-sm">{playlist.name}</div>
            </motion.button>
          ))}
        </div>

        {/* Music Player */}
        <div className={`bg-gradient-to-br ${currentPlaylist.color} rounded-2xl p-8 mb-6`}>
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">{currentPlaylist.emoji}</div>
            <h2 className="text-2xl font-bold text-white mb-2">{currentPlaylist.name}</h2>
            <p className="text-white/90">{currentPlaylist.description}</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <input
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={(e) => {
                const newTime = parseFloat(e.target.value)
                setCurrentTime(newTime)
                if (audioRef.current) {
                  audioRef.current.currentTime = newTime
                }
              }}
              className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-white/80 text-sm mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-6 mb-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="p-3 bg-white/20 hover:bg-white/30 rounded-full text-white text-xl"
            >
              ⏭️
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePlayPause}
              className="p-4 bg-white/30 hover:bg-white/40 rounded-full text-white text-3xl"
            >
              {isPlaying ? '⏸️' : '▶️'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="p-3 bg-white/20 hover:bg-white/30 rounded-full text-white text-xl"
            >
              ⏭️
            </motion.button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center justify-center space-x-4">
            <span className="text-white text-xl">🔊</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="w-48 h-2 bg-white/30 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-white text-sm">{Math.round(volume * 100)}%</span>
          </div>
        </div>

        {/* Background Visual */}
        <motion.div
          className={`h-32 rounded-xl bg-gradient-to-br ${currentPlaylist.color} opacity-20`}
          animate={{
            scale: isPlaying ? [1, 1.02, 1] : 1,
          }}
          transition={{
            duration: 2,
            repeat: isPlaying ? Infinity : 0,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      <audio
        ref={audioRef}
        src={AUDIO_SOURCES[currentPlaylist.id]}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  )
}

export default FocusMusic

