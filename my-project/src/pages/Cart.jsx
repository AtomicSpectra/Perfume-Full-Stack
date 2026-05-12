import { Link } from 'react-router-dom'
import './Cart.css'

function Cart() {
  const items = [
    { name: 'Oud & Amber Noir', detail: 'Scent Profile: Woody, Intense', price: '$285.00' },
    { name: 'Fleur de Vanille', detail: 'Scent Profile: Floral, Gourmand', price: '$95.00' },
  ]

  return (
    <main className="cart-page">
      <header className="cart-nav">
        <nav aria-label="Cart page navigation" className="cart-nav-links">
          <Link to="/">Home</Link>
          <Link to="/collection">Collection</Link>
          <a href="#journal">The Journal</a>
        </nav>
        <p className="cart-brand">Aromatic</p>
        <div className="cart-icons" aria-hidden="true">
          <span>⌕</span>
          <span>⚿</span>
          <span>👤</span>
        </div>
      </header>

      <section className="cart-heading">
        <h1>Your Selection</h1>
        <p>A curated edit of your sensory preferences prepared for immediate dispatch.</p>
      </section>

      <section className="cart-content">
        <div className="cart-main">
          <section className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.name}>
                <div className="cart-image">Image</div>
                <div className="cart-item-meta">
                  <div>
                    <h2>{item.name}</h2>
                    <p>{item.detail}</p>
                  </div>
                  <button type="button" className="item-close" aria-label={`Remove ${item.name}`}>
                    ×
                  </button>
                </div>
                <div className="cart-item-footer">
                  <button type="button" className="qty-btn">
                    - 01 +
                  </button>
                  <strong>{item.price}</strong>
                </div>
              </article>
            ))}
          </section>

          <section className="checkout-panel">
            <h3>Shipping Details</h3>
            <div className="form-grid">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
              <input className="full" type="email" placeholder="Email Address" />
              <input className="full" type="text" placeholder="Street Address" />
              <input type="text" placeholder="City" />
              <input type="text" placeholder="Postal Code" />
              <input type="text" placeholder="Country" />
            </div>

            <h3>Payment Method</h3>
            <div className="payment-box">
              <label className="radio-row">
                <input defaultChecked type="radio" name="payment" />
                <span>Credit / Debit Card</span>
              </label>
              <input type="text" placeholder="Card Number" />
              <div className="inline-inputs">
                <input type="text" placeholder="Expiry (MM/YY)" />
                <input type="text" placeholder="CVC" />
              </div>
            </div>
            <button type="button" className="ghost-pay">
              UPI Transfer
            </button>
            <button type="button" className="ghost-pay">
              Net Banking
            </button>
            <button type="button" className="pay-btn">
              Pay Now - $410.40
            </button>
          </section>
        </div>

        <aside className="cart-side">
          <section className="summary-card">
            <h3>Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>$380.00</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>$19.95</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax</span>
              <span>$10.45</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <strong>$410.40</strong>
            </div>
            <button type="button" className="pay-btn">
              Proceed to Checkout
            </button>
          </section>

          <section className="commitment-card">
            <h4>Our Commitment</h4>
            <ul>
              <li>Sustainably sourced scent notes with modern production methods.</li>
              <li>Every order includes a sample collection of our seasonal edits.</li>
              <li>Carbon neutral wrapping made from premium recycled packaging.</li>
            </ul>
          </section>

          <div className="side-banner">Exclusive Offer Placeholder</div>
        </aside>
      </section>

      <footer className="cart-footer">
        <p className="cart-brand">Aromatic</p>
        <div>
          <h5>Discovery</h5>
          <a href="#shop">Shop</a>
          <a href="#best">Bestsellers</a>
          <a href="#journal">The Journal</a>
        </div>
        <div>
          <h5>Client Care</h5>
          <a href="#returns">Returns</a>
          <a href="#shipping">Shipping</a>
          <a href="#inquiries">Inquiries</a>
        </div>
        <div>
          <h5>Commitment</h5>
          <a href="#sustainability">Sustainability</a>
          <a href="#ethics">Our Ethics</a>
        </div>
      </footer>
    </main>
  )
}

export default Cart
