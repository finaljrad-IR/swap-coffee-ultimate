import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>☕ SWAP.COFFEE - Ultimate TON DEX</h1>
        <p>Professional Blockchain DEX Platform</p>
      </header>

      <main className="app-main">
        <section className="hero">
          <div className="hero-content">
            <h2>Welcome to SWAP.COFFEE</h2>
            <p>Experience the future of decentralized trading on the TON blockchain</p>
            <button className="cta-button">Get Started</button>
          </div>
        </section>

        <section className="features">
          <div className="feature-card">
            <h3>⚡ Lightning Fast</h3>
            <p>Powered by TON blockchain technology</p>
          </div>
          <div className="feature-card">
            <h3>🔒 Secure</h3>
            <p>Enterprise-grade security and encryption</p>
          </div>
          <div className="feature-card">
            <h3>💰 Low Fees</h3>
            <p>Minimal transaction costs</p>
          </div>
          <div className="feature-card">
            <h3>🌍 Global</h3>
            <p>Available worldwide 24/7</p>
          </div>
        </section>

        <section className="stats">
          <div className="stat">
            <h4>Total Volume</h4>
            <p>$0.00</p>
          </div>
          <div className="stat">
            <h4>Active Users</h4>
            <p>0</p>
          </div>
          <div className="stat">
            <h4>Transactions</h4>
            <p>0</p>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 SWAP.COFFEE. All rights reserved.</p>
        <p>Built with ☕ for the TON Community</p>
      </footer>
    </div>
  )
}

export default App
