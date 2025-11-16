import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-lg md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              <span className="hidden sm:inline">⏱️ Productivity Buddy</span>
              <span className="sm:hidden">⏱️ PB</span>
            </motion.div>
          </Link>
          
          <div className="flex items-center space-x-2 md:space-x-4">
            <Link
              to="/pomodoro"
              className="text-sm md:text-base text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2 py-1"
            >
              <span className="hidden sm:inline">Timer</span>
              <span className="sm:hidden">🍅</span>
            </Link>
            <Link
              to="/music"
              className="text-sm md:text-base text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2 py-1"
            >
              <span className="hidden sm:inline">Music</span>
              <span className="sm:hidden">🎵</span>
            </Link>
            <Link
              to="/blocker"
              className="text-sm md:text-base text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2 py-1"
            >
              <span className="hidden sm:inline">Blocker</span>
              <span className="sm:hidden">🚫</span>
            </Link>
            <Link
              to="/tracker"
              className="text-sm md:text-base text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-2 py-1"
            >
              <span className="hidden sm:inline">Tracker</span>
              <span className="sm:hidden">📊</span>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            >
              {darkMode ? '☀️' : '🌙'}
            </motion.button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

