import { useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import PortfolioPage from './pages/PortfolioPage'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'portfolio'>('home')

  return (
    <div className="container">
      {/* Navigation Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="name">Byanca Souza</h1>
          <p className="subtitle">Estudante de Sistemas de Informação</p>
          <nav className="nav-menu">
            <button
              className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              Inicial
            </button>
            <button
              className={`nav-btn ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => setCurrentPage('about')}
            >
              Sobre
            </button>
            <button
              className={`nav-btn ${currentPage === 'portfolio' ? 'active' : ''}`}
              onClick={() => setCurrentPage('portfolio')}
            >
              Portfólio
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'portfolio' && <PortfolioPage />}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Byanca Souza. Todos os direitos reservados.</p>
      </footer>
    </div>
  )
}

export default App
