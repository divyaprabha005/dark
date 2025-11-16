import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WebsiteBlocker = () => {
  const [blockedSites, setBlockedSites] = useState(() => {
    const saved = localStorage.getItem('blockedSites')
    return saved ? JSON.parse(saved) : []
  })
  const [newSite, setNewSite] = useState('')
  const [testSite, setTestSite] = useState('')
  const [showAlert, setShowAlert] = useState(false)
  const [alertSite, setAlertSite] = useState('')

  useEffect(() => {
    localStorage.setItem('blockedSites', JSON.stringify(blockedSites))
  }, [blockedSites])

  const handleAddSite = () => {
    if (newSite.trim() && !blockedSites.includes(newSite.trim().toLowerCase())) {
      setBlockedSites([...blockedSites, newSite.trim().toLowerCase()])
      setNewSite('')
    }
  }

  const handleUnblock = (site) => {
    setBlockedSites(blockedSites.filter(s => s !== site))
  }

  const handleTestSite = () => {
    const siteToTest = testSite.trim().toLowerCase()
    if (blockedSites.some(blocked => siteToTest.includes(blocked) || blocked.includes(siteToTest))) {
      setAlertSite(siteToTest)
      setShowAlert(true)
      setTestSite('')
      setTimeout(() => setShowAlert(false), 3000)
    } else {
      alert(`✅ ${testSite} is not blocked. You can visit it!`)
      setTestSite('')
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          🚫 Website Blocker
        </h1>

        {/* Add Site Section */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Add a website to block (e.g., youtube, instagram, facebook)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSite}
              onChange={(e) => setNewSite(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSite()}
              placeholder="Enter website name..."
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-red-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddSite}
              className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold shadow-lg"
            >
              Block
            </motion.button>
          </div>
        </div>

        {/* Test Site Section */}
        <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Test if a site is blocked
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={testSite}
              onChange={(e) => setTestSite(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleTestSite()}
              placeholder="Enter website to test..."
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTestSite}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold shadow-lg"
            >
              Test
            </motion.button>
          </div>
        </div>

        {/* Blocked Sites List */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
            Blocked Websites ({blockedSites.length})
          </h2>
          {blockedSites.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <p className="text-lg">No websites blocked yet.</p>
              <p className="text-sm mt-2">Add websites above to start blocking distractions!</p>
            </div>
          ) : (
            <div className="space-y-2">
              <AnimatePresence>
                {blockedSites.map((site) => (
                  <motion.div
                    key={site}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🚫</span>
                      <span className="font-medium text-gray-800 dark:text-white">
                        {site}
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleUnblock(site)}
                      className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold text-sm"
                    >
                      Unblock
                    </motion.button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Alert Modal */}
        <AnimatePresence>
          {showAlert && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowAlert(false)}
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md mx-4 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4">🚫</div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    Site Blocked!
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    <span className="font-semibold">{alertSite}</span> is blocked. Stay focused!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowAlert(false)}
                    className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
                  >
                    Got it
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default WebsiteBlocker

