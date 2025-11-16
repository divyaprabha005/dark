import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PomodoroTimer from './pages/PomodoroTimer'
import FocusMusic from './pages/FocusMusic'
import WebsiteBlocker from './pages/WebsiteBlocker'
import ScreenTimeTracker from './pages/ScreenTimeTracker'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pomodoro" element={<PomodoroTimer />} />
            <Route path="/music" element={<FocusMusic />} />
            <Route path="/blocker" element={<WebsiteBlocker />} />
            <Route path="/tracker" element={<ScreenTimeTracker />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

