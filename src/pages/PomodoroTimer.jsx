import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const MOTIVATIONAL_QUOTES = [
  "Focus is not about saying yes to everything. It's about saying no to all but the most essential things.",
  "The way to get started is to quit talking and begin doing.",
  "Concentrate all your thoughts upon the work at hand. The sun's rays do not burn until brought to a focus.",
  "Productivity is never an accident. It is always the result of a commitment to excellence.",
  "The secret of getting ahead is getting started.",
  "Don't watch the clock; do what it does. Keep going.",
  "You don't have to be great to start, but you have to start to be great.",
  "Focus on being productive instead of busy."
]

const PomodoroTimer = () => {
  const [workMinutes, setWorkMinutes] = useState(() => {
    const saved = localStorage.getItem('pomodoroWorkMinutes')
    return saved ? parseInt(saved) : 25
  })
  const [breakMinutes, setBreakMinutes] = useState(() => {
    const saved = localStorage.getItem('pomodoroBreakMinutes')
    return saved ? parseInt(saved) : 5
  })
  const [timeLeft, setTimeLeft] = useState(workMinutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [isBreak, setIsBreak] = useState(false)
  const [quote, setQuote] = useState(MOTIVATIONAL_QUOTES[0])
  const intervalRef = useRef(null)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!isRunning) return

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Timer finished
          playAlertSound()
          setIsBreak(!isBreak)
          return (isBreak ? workMinutes : breakMinutes) * 60
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [isRunning, isBreak, workMinutes, breakMinutes])

  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(isBreak ? breakMinutes * 60 : workMinutes * 60)
    }
  }, [workMinutes, breakMinutes, isBreak, isRunning])

  useEffect(() => {
    // Change quote every 30 seconds
    const quoteInterval = setInterval(() => {
      const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)]
      setQuote(randomQuote)
    }, 30000)

    return () => clearInterval(quoteInterval)
  }, [])

  const playAlertSound = () => {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 800
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setIsBreak(false)
    setTimeLeft(workMinutes * 60)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = ((isBreak ? breakMinutes * 60 : workMinutes * 60) - timeLeft) / (isBreak ? breakMinutes * 60 : workMinutes * 60)

  useEffect(() => {
    localStorage.setItem('pomodoroWorkMinutes', workMinutes.toString())
  }, [workMinutes])

  useEffect(() => {
    localStorage.setItem('pomodoroBreakMinutes', breakMinutes.toString())
  }, [breakMinutes])

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          🍅 Pomodoro Timer
        </h1>

        {/* Settings */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Work Duration (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="60"
              value={workMinutes}
              onChange={(e) => setWorkMinutes(parseInt(e.target.value) || 1)}
              disabled={isRunning}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Break Duration (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="30"
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(parseInt(e.target.value) || 1)}
              disabled={isRunning}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Timer Display */}
        <div className="text-center mb-8">
          <div className={`text-6xl md:text-8xl font-bold mb-4 ${isBreak ? 'text-green-500' : 'text-red-500'}`}>
            {formatTime(timeLeft)}
          </div>
          <div className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
            {isBreak ? '☕ Break Time' : '💼 Work Time'}
          </div>
          
          {/* Progress Circle */}
          <div className="relative w-64 h-64 mx-auto mb-6">
            <svg className="transform -rotate-90 w-64 h-64">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200 dark:text-gray-700"
              />
              <motion.circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress)}`}
                className={isBreak ? 'text-green-500' : 'text-red-500'}
                initial={{ strokeDashoffset: `${2 * Math.PI * 120}` }}
                animate={{ strokeDashoffset: `${2 * Math.PI * 120 * (1 - progress)}` }}
                transition={{ duration: 1 }}
              />
            </svg>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center space-x-4 mb-8">
          {!isRunning ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold shadow-lg"
            >
              ▶ Start
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePause}
              className="px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-semibold shadow-lg"
            >
              ⏸ Pause
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold shadow-lg"
          >
            🔄 Reset
          </motion.button>
        </div>

        {/* Motivational Quote */}
        <motion.div
          key={quote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-lg p-6 text-center"
        >
          <p className="text-gray-700 dark:text-gray-300 italic text-lg">
            "{quote}"
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default PomodoroTimer

