import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ChatAppProject from './pages/ChatAppProject'

export default function App() {
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/chat-app" element={<ChatAppProject />} />
        </Routes>
      </AnimatePresence>
    </>
  )
}
