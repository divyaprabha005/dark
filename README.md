# Productivity Buddy

A responsive React + Tailwind web app that helps users focus and manage their time with anti-distraction tools.

## Features

- 🍅 **Pomodoro Timer** - Customizable work and break intervals with motivational quotes
- 🎵 **Focus Music** - Ambient sound player with multiple playlist options
- 🚫 **Website Blocker** - Frontend simulation to block distracting websites
- 📊 **Screen Time Tracker** - Track and visualize your daily focus time

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- LocalStorage for data persistence

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Deployment

This app is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will automatically detect Vite and configure the build settings

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Features in Detail

### Pomodoro Timer
- Customizable work and break durations
- Visual countdown with progress circle
- Alert sound when timer completes
- Motivational quotes that change during sessions

### Focus Music
- Four playlist options: Lo-Fi, Nature Sounds, Rain, White Noise
- Play/Pause/Next controls
- Volume control
- Animated background visuals

### Website Blocker
- Add/remove websites from block list
- Test if a site is blocked
- Alert modal when attempting to visit blocked sites
- Data persists in LocalStorage

### Screen Time Tracker
- Start/Stop tracking focus time
- Daily and total time statistics
- Progress visualization
- Reset functionality

## Dark Mode

Toggle between light and dark themes using the moon/sun icon in the navigation bar. Your preference is saved in LocalStorage.

## License

© 2025 Productivity Buddy

