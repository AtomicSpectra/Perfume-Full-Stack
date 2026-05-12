import { Link } from 'react-router-dom'
import './Collection.css'

function Collection() {
  const products = [
    { name: 'Cedar & Sage Oil', sub: 'Essential Oils', price: '$58.00' },
    { name: 'Dusk Ritual Set', sub: 'Luxury Candles', price: '$85.00' },
    { name: 'Terrazzo Burner', sub: 'Oil Burners', price: '$72.00' },
    { name: 'The Explorer Kit', sub: 'Luxury Candles', price: '$56.00' },
  ]

  const quotes = [
    {
      text: '"The Stone Diffuser has made a piece of art and a functional object. The aroma rounds off my studio without being overwhelming."',
      name: 'Eleanor L',
      role: 'Interior Designer',
    },
    {
      text: '"Shipping was impeccable. The packaging feels like a gift to yourself. The Dusk Ritual oil has transformed my evenings."',
      name: 'Maya S',
      role: 'Gift Collector',
    },
    {
      text: '"Minimalist perfection. The scent range blends luxury with signature notes that feel restorative."',
      name: 'Noah D',
      role: 'Art Director',
    },
  ]

  return (
    <main className="collection-page">
      <header className="collection-nav">
        <p className="collection-brand">Aromatic</p>
        <nav aria-label="Collection primary navigation" className="collection-links">
          <Link to="/">Home</Link>
          <Link to="/collection" className="is-active">
            Collection
          </Link>
          <a href="#about">The Art of Scent</a>
          <Link to="/cart">Cart</Link>
        </nav>
        <div className="collection-icons" aria-hidden="true">
          <span>⌕</span>
          <span>◦</span>
          <Link to="/cart" className="collection-cart-icon" aria-label="Open cart">
            👜
          </Link>
        </div>
      </header>

      <section className="collection-hero">
        <p className="collection-kicker">Collection</p>
        <h1>The Sensory Edit</h1>
        <div className="collection-filter-row">
          <div className="collection-filters">
            <button type="button" className="chip is-selected">
              All Collections
            </button>
            <button type="button" className="chip">
              Diffusers
            </button>
            <button type="button" className="chip">
              Essential Oils
            </button>
            <button type="button" className="chip">
              Luxury Candles
            </button>
          </div>
          <p className="collection-sort">Filter By - Scent Family - Sort</p>
        </div>
      </section>

      <section className="collection-showcase">
        <article className="feature-product">
          <div className="collection-placeholder feature-photo">Image Placeholder</div>
          <div className="feature-meta">
            <p className="feature-sub">Featured Item</p>
            <h2>The Stone Diffuser</h2>
            <p>$120.00</p>
            <button type="button" className="add-btn">
              Add to Cart
            </button>
          </div>
        </article>
        <article className="side-product">
          <div className="collection-placeholder side-photo">Image Placeholder</div>
          <h3>{products[0].name}</h3>
          <p>{products[0].sub}</p>
          <div className="price-row">
            <span>{products[0].price}</span>
          </div>
          <button type="button" className="add-btn">
            Add to Cart
          </button>
        </article>
      </section>

      <section className="collection-grid">
        {products.slice(1).map((product) => (
          <article className="grid-card" key={product.name}>
            <div className="collection-placeholder grid-photo">Image Placeholder</div>
            <h3>{product.name}</h3>
            <p>{product.sub}</p>
            <div className="price-row">
              <span>{product.price}</span>
            </div>
            <button type="button" className="add-btn">
              Add to Cart
            </button>
          </article>
        ))}
      </section>

      <section className="testimonials">
        <h2>Client Experiences</h2>
        <p className="testimonials-sub">The scent of quiet luxury, described by you.</p>
        <div className="quote-grid">
          {quotes.map((quote) => (
            <article className="quote-card" key={quote.name}>
              <p className="stars">★★★★★</p>
              <p className="quote-text">{quote.text}</p>
              <p className="quote-name">{quote.name}</p>
              <p className="quote-role">{quote.role}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="collection-footer">
        <div>
          <p className="collection-brand">Aromatic</p>
          <p className="footer-note">
            Luxury home scents formulated to transform your personal environment.
          </p>
        </div>
        <div className="footer-col">
          <h4>Collection</h4>
          <a href="#new">New In</a>
          <a href="#candles">Candles</a>
          <a href="#diffusers">Diffusers</a>
        </div>
        <div className="footer-col">
          <h4>Information</h4>
          <a href="#about">About</a>
          <a href="#journal">Journal</a>
          <a href="#shipping">Shipping</a>
          <a href="#support">Support</a>
        </div>
        <div className="footer-col">
          <h4>Inquiries</h4>
          <a href="mailto:hello@aromatic.com">hello@aromatic.com</a>
          <a href="#newsletter">Join Newsletter</a>
        </div>
      </footer>
    </main>
  )
}

export default Collection
