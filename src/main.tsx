import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import Login from './views/login.tsx'
import Register from './views/register.tsx'
import Account from './views/account.tsx'
import RocketGame from './views/rocketgame.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import { Navigate } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes> 
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected routes where user must be logged in to access*/}
      <Route path="/account/:id" element={<ProtectedRoute><Account /></ProtectedRoute>} />
      <Route path="/rocket" element={<ProtectedRoute><RocketGame /></ProtectedRoute>} />

      {/* Catches all endpoints not declared above and redirects to home page */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
)