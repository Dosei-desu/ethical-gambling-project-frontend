import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import Login from './views/login.tsx'
import Account from './views/account.tsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from "./components/ProtectedRoute.tsx";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />
      
      <Route
        path="/account/:id"
        element={
          <ProtectedRoute>
            <Account />
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
)