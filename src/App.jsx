import './App.css'
import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import Home from './pages/Home'
import Databases from './pages/Databases'
import Compare from './pages/Compare'
import Game from './pages/Game'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/databases" element={<Databases />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/game" element={<Game />} />
      </Routes>
    </>
  )
}

export default App