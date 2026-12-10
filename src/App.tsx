import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'
import ToyDetailPage from './pages/ToyDetailPage'
import ToyListPage from './pages/ToyListPage'


function App() {
  return (
    <div className="app_shell">
      <Header />

      <main className="app_main">
        <Routes>
          <Route path="/" element={<ToyListPage />} />
          <Route path="/toys/:id" element={<ToyDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
