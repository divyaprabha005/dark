import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  const features = [
    {
      title: 'Pomodoro Timer',
      description: 'Focus with timed work sessions and breaks',
      icon: '🍅',
      path: '/pomodoro',
      color: 'from-red-500 to-orange-500'
    },
    {
      title: 'Focus Music',
      description: 'Ambient sounds to enhance concentration',
      icon: '🎵',
      path: '/music',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Website Blocker',
      description: 'Block distracting websites during focus time',
      icon: '🚫',
      path: '/blocker',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Screen Time Tracker',
      description: 'Monitor your productivity and focus time',
      icon: '📊',
      path: '/tracker',
      color: 'from-green-500 to-emerald-500'
    }
  ]

  return (
    <div className="min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Productivity Buddy
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
          Stay Focused. Stay Productive.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={feature.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to={feature.path}>
              <div className={`bg-gradient-to-br ${feature.color} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-full`}>
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h2 className="text-2xl font-bold text-white mb-2">{feature.title}</h2>
                <p className="text-white/90">{feature.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Home

