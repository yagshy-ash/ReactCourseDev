import './App.css'
import { BrowserRouter , Route,  Routes } from 'react-router-dom'
import MainLayout from './pages/layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import AuthLayout from './pages/layouts/AuthLayout'
import Register from './pages/Register'
import Login from './pages/Login'
import { ThemeProvider } from './context/ThemeContext'
import { CartProvider } from './context/CartContext'




function App() {

  return (
    <ThemeProvider>
      <CartProvider>

      <BrowserRouter>
        <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
            </Route>

          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </CartProvider>
    </ThemeProvider>

  )
}

export default App
