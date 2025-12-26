import './App.css'
import Navbar from './components/NavBar.tsx'
import Home from './views/home.tsx'
import About from './views/About.tsx'
import Login from './views/login.tsx'
import Register from './views/register.tsx'
import Account from './views/account.tsx'
import RocketGame from './views/rocketgame.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import { Navigate } from 'react-router-dom'
import { useState } from 'react'

const App: React.FC = () => {
  const [loggedIn, setLoggedIn] = useState<boolean>(!!localStorage.getItem("userId")); //sets to True if there is a userId

  const handleLogout = () => {    
    localStorage.removeItem("userId");
    setLoggedIn(false);
  }

  return (
  <BrowserRouter>
    <Navbar loggedIn={loggedIn} handleLogout={handleLogout} />
      <Routes> 
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={() => setLoggedIn(true)} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        
        {/* Protected routes where user must be logged in to access*/}
        <Route path="/account/:id" element={<ProtectedRoute><Account /></ProtectedRoute>} />
        <Route path="/rocket" element={<ProtectedRoute><RocketGame /></ProtectedRoute>} />

        {/* Catches all endpoints not declared above and redirects to home page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
  </BrowserRouter>
  )
}

export default App;