import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const ScreenTimeTracker = () => {
  const [totalTime, setTotalTime] = useState(() => {
    const saved = localStorage.getItem('screenTimeTotal')
    return saved ? parseInt(saved) : 0
  })
  const [dailyTime, setDailyTime] = useState(() => {
    const saved = localStorage.getItem('screenTimeDaily')
    const today = new Date().toDateString()
    if (saved) {
      const data = JSON.parse(saved)
      if (data.date === today) {
        return data.time
      }
    }
    return 0
  })
  const [startTime, setStartTime] = useState(null)
  const [initialDailyTime, setInitialDailyTime] = useState(0)
  const [isTracking, setIsTracking] = useState(false)

  useEffect(() => {
    let interval = null
    if (isTracking && startTime) {
      interval = setInterval(() => {
        const now = Date.now()
        const elapsed = Math.floor((now - startTime) / 1000)
        setDailyTime(initialDailyTime + elapsed)
      }, 1000)
    } else {
      if (interval) clearInterval(interval)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isTracking, startTime, initialDailyTime])

  useEffect(() => {
    const today = new Date().toDateString()
    localStorage.setItem('screenTimeDaily', JSON.stringify({ date: today, time: dailyTime }))
    localStorage.setItem('screenTimeTotal', totalTime.toString())
  }, [dailyTime, totalTime])

  const handleStart = () => {
    setInitialDailyTime(dailyTime)
    setStartTime(Date.now())
    setIsTracking(true)
  }

  const handleStop = () => {
    if (startTime) {
      const elapsed = Math.floor((Date.now() - startTime) / 1000)
      setTotalTime(prev => prev + elapsed)
      // dailyTime is already updated by the interval, no need to add again
    }
    setIsTracking(false)
    setStartTime(null)
  }

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all tracking data?')) {
      setTotalTime(0)
      setDailyTime(0)
      setIsTracking(false)
      setStartTime(null)
      localStorage.removeItem('screenTimeTotal')
      localStorage.removeItem('screenTimeDaily')
    }
  }

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`
    } else {
      return `${secs}s`
    }
  }

  const dailyHours = Math.floor(dailyTime / 3600)
  const dailyProgress = Math.min((dailyTime / (8 * 3600)) * 100, 100) // 8 hours goal

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          📊 Screen Time Tracker
        </h1>

        {/* Tracking Controls */}
        <div className="text-center mb-8">
          {!isTracking ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStart}
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-lg shadow-lg"
            >
              ▶ Start Tracking
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStop}
              className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold text-lg shadow-lg"
            >
              ⏸ Stop Tracking
            </motion.button>
          )}
        </div>

        {/* Daily Time Card */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl p-6 mb-6 text-white"
        >
          <h2 className="text-xl font-semibold mb-2">Today's Focus Time</h2>
          <div className="text-4xl font-bold mb-4">{formatTime(dailyTime)}</div>
          
          {/* Progress Bar */}
          <div className="mb-2">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{dailyHours}h / 8h goal</span>
            </div>
            <div className="w-full bg-white/30 rounded-full h-4">
              <motion.div
                className="bg-white rounded-full h-4"
                initial={{ width: 0 }}
                animate={{ width: `${dailyProgress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Total Time Card */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 mb-6 text-white"
        >
          <h2 className="text-xl font-semibold mb-2">Total Focus Time</h2>
          <div className="text-4xl font-bold">{formatTime(totalTime)}</div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-800 dark:text-white">
              {Math.floor(totalTime / 3600)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Hours</div>
          </div>
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-800 dark:text-white">
              {Math.floor(dailyTime / 3600)}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Today's Hours</div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold"
          >
            🔄 Reset All Data
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

export default ScreenTimeTracker

