import { useEffect, useState } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import Collection from './pages/Collection'
import Cart from './pages/Cart'
import heroFlowers from './assets/hero-flowers.png'
import heroFlowersAlt from './assets/hero-flowers-alt.png'
import heroFlowersAlt2 from './assets/hero-flowers-alt-2.png'
import heroFlowersAlt3 from './assets/hero-flowers-alt-3.png'
import featureLivingRoom from './assets/feature-living-room.png'
import featureAmbiance from './assets/feature-ambiance.png'
import './App.css'

function HomePage() {
  const heroImages = [heroFlowers, heroFlowersAlt, heroFlowersAlt2, heroFlowersAlt3]
  const [heroIndex, setHeroIndex] = useState(0)
  const [previousHeroIndex, setPreviousHeroIndex] = useState(0)
  const [isHeroTransitioning, setIsHeroTransitioning] = useState(false)

  const getHeroBackground = (imageUrl) =>
    `linear-gradient(110deg, rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.08)), url(${imageUrl})`

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setHeroIndex((current) => {
        const next = (current + 1) % heroImages.length
        setPreviousHeroIndex(current)
        setIsHeroTransitioning(true)
        return next
      })
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [heroImages.length])

  useEffect(() => {
    if (!isHeroTransitioning) return undefined

    const transitionTimeout = window.setTimeout(() => {
      setIsHeroTransitioning(false)
    }, 900)

    return () => window.clearTimeout(transitionTimeout)
  }, [isHeroTransitioning])

  const products = [
    { title: 'Lush Meadows', notes: 'Cedar & Mint', price: '$48' },
    { title: 'Fire & Smoke', notes: 'Clove & Amber', price: '$54' },
    { title: 'Misty Wood', notes: 'Pine & Sage', price: '$52' },
  ]

  return (
    <main className="page">
      <header className="top-nav">
        <p className="brand-mark">Aromatique</p>
        <nav aria-label="Main navigation" className="top-nav-links">
          <Link to="/">Home</Link>
          <Link to="/collection">Collection</Link>
          <a href="#about">About</a>
          <a href="#journal">Journal</a>
          <Link to="/cart">Cart</Link>
        </nav>
        <Link className="text-btn nav-btn nav-link-btn" to="/collection">
          Explore
        </Link>
      </header>

      <section className="hero-frame">
        <div className="hero-inner">
          <div
            className="hero-bg hero-bg-current"
            style={{ backgroundImage: getHeroBackground(heroImages[heroIndex]) }}
          />
          <div
            className={`hero-bg hero-bg-previous ${isHeroTransitioning ? 'is-fading' : ''}`}
            style={{ backgroundImage: getHeroBackground(heroImages[previousHeroIndex]) }}
          />
          <div className="hero-card">
            <p className="eyebrow">Crafted for Elevated Living</p>
            <h1>Transform Your Space Into a 5-Star Fragrance Experience</h1>
            <Link to="/collection" className="primary-btn nav-link-btn">
              Shop Collection
            </Link>
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <article className="feature-card feature-card-media">
          <div className="feature-media">
            <img
              src={featureLivingRoom}
              alt="Perfume bottle for curated living room blends"
              className="feature-image"
            />
            <div className="feature-overlay">
              <h2>Scents for You</h2>
              <p>Curated blends tuned for living rooms, studies, and restful corners.</p>
            </div>
          </div>
        </article>
        <article className="feature-card feature-card-media">
          <div className="feature-media">
            <img
              src={featureAmbiance}
              alt="Perfume bottle showing long-lasting scent ambiance"
              className="feature-image feature-image-cover"
            />
            <div className="feature-overlay">
              <h2>Long Lasting</h2>
              <p>Balanced diffusion profile for all-day ambiance without overpowering notes.</p>
            </div>
          </div>
        </article>
      </section>

      <section className="highlight-card">
        <div className="placeholder placeholder-large">Image Placeholder</div>
        <div className="highlight-content">
          <p className="eyebrow">Featured Fragrance</p>
          <h2>Meet Meadowgate</h2>
          <p>
            A calm, mineral-forward blend grounded in moss and softened with citrus peel.
          </p>
          <button type="button" className="text-btn">
            View Details
          </button>
        </div>
      </section>

      <section className="products">
        <div className="section-heading">
          <h2>Signature Scents for the Discerning Home</h2>
          <button type="button" className="text-btn">
            View All
          </button>
        </div>
        <div className="product-grid">
          {products.map((item) => (
            <article key={item.title} className="product-card">
              <div className="placeholder placeholder-tall">Image Placeholder</div>
              <h3>{item.title}</h3>
              <p>{item.notes}</p>
              <span>{item.price}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="timeline">
        <h2>The Evolution of Home Scenting</h2>
        <div className="timeline-table">
          <div className="table-head">
            <span>Era</span>
            <span>Materials</span>
            <span>Method</span>
            <span>Experience</span>
          </div>
          <div className="table-row">
            <span>Ancient</span>
            <span>Natural Resins</span>
            <span>Open Flame</span>
            <span>Ritual Atmosphere</span>
          </div>
          <div className="table-row">
            <span>Modern</span>
            <span>Fine Oils</span>
            <span>Cold Diffusion</span>
            <span>Balanced Ambient Scent</span>
          </div>
        </div>
      </section>

      <section className="metrics">
        <div className="metric-copy">
          <p>
            <strong>95%</strong> customers satisfied
          </p>
          <p>
            <strong>90+</strong> luxury ambience profiles
          </p>
        </div>
        <div className="placeholder placeholder-wide">Image Placeholder</div>
      </section>

      <footer className="footer">
        <p className="brand">Aromatique</p>
        <nav aria-label="Footer navigation" className="footer-grid">
          <Link to="/collection">Collection</Link>
          <a href="#about">About</a>
          <a href="#journal">Journal</a>
          <a href="#shipping">Shipping</a>
          <a href="#support">Support</a>
          <a href="#contact">Contact</a>
        </nav>
      </footer>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
