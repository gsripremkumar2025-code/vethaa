import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Leaf,
  Search,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  Truck,
  ArrowRight,
  Plus,
  Minus,
  Star,
  ShieldCheck,
  Milk,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { useCart } from "../context/cart";
import { money, categories } from "../data/products.js";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Vethaa Dairy home">
      <img className="brand-logo" src="/vethaa-logo.png?v=2" alt="Vethaa Dairy" />
    </Link>
  );
}
function SearchBox() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  return (
    <form
      className="search-form"
      onSubmit={(e) => {
        e.preventDefault();
        void navigate({ to: "/products", search: { q: query, category: "all" } });
      }}
    >
      <Search size={17} className="text-muted-foreground" />
      <input
        aria-label="Search dairy products"
        placeholder="Search for milk, ghee, paneer & more..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button variant="ghost" size="icon" aria-label="Submit search">
        <ArrowRight />
      </Button>
    </form>
  );
}
export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const links = (
    <>
      <Link to="/" activeOptions={{ exact: true }} onClick={() => setOpen(false)}>
        Home
      </Link>
      <Link to="/products" search={{ category: "all", q: "" }} onClick={() => setOpen(false)}>
        Shop All <span className="text-muted-foreground">⌄</span>
      </Link>
      <Link to="/products" search={{ category: "milk", q: "" }} onClick={() => setOpen(false)}>
        Fresh Milk
      </Link>
      <Link
        to="/products"
        search={{ category: "milk-products", q: "" }}
        onClick={() => setOpen(false)}
      >
        Dairy Products
      </Link>
      <Link to="/about" onClick={() => setOpen(false)}>
        Our Story
      </Link>
      <Link to="/contact" onClick={() => setOpen(false)}>
        Contact Us
      </Link>
    </>
  );
  return (
    <header>
      <div className="announcement">
        Freshness you can trust, every single day. <span className="mx-2">|</span> Free delivery on
        orders above ₹500
      </div>
      <div className="store-width header-main">
        <Brand />
        <SearchBox />
        <div className="header-actions">
          <Link to="/login" aria-label="My account">
            <UserRound size={21} />
            <span>My Account</span>
          </Link>
          <Link to="/cart" aria-label={`Shopping cart, ${count} items`}>
            <div className="cart-icon">
              <ShoppingBag size={21} />
              <span className="cart-count">{count}</span>
            </div>
            <span>My Cart</span>
          </Link>
          <Button
            className="mobile-menu-button"
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <div className="nav-band">
        <div className="store-width nav-inner">
          <nav className="main-nav">{links}</nav>
          <div className="delivery-note">
            <Truck size={16} /> Farm fresh. Delivered with care.
          </div>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav">
          {links}
          <SearchBox />
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  function subscribe(e) {
    e.preventDefault();
    toast.success("Thank you! This is a sample newsletter signup; no email was sent.");
    e.currentTarget.reset();
  }
  return (
    <>
      <section className="newsletter">
        <div className="store-width newsletter-inner">
          <div>
            <div className="eyebrow">
              <Leaf size={12} /> A little freshness in your inbox
            </div>
            <h2 className="mt-2">Good things come to those who subscribe.</h2>
            <p>Fresh updates, dairy goodness and offers worth waking up for.</p>
          </div>
          <form onSubmit={subscribe}>
            <input
              type="email"
              required
              aria-label="Newsletter email"
              placeholder="Enter your email address"
            />
            <Button type="submit" className="h-11">
              Subscribe <ArrowRight />
            </Button>
          </form>
        </div>
      </section>
      <footer className="footer">
        <div className="store-width">
          <div className="footer-grid">
            <div>
              <Brand />
              <p>
                Bringing the simple goodness of fresh dairy to your family. Pure ingredients. Honest
                care. Every day.
              </p>
            </div>
            <div>
              <h3>Explore Vethaa</h3>
              <div className="footer-links">
                <Link to="/products" search={{ q: "", category: "all" }}>
                  Shop All Products
                </Link>
                <Link to="/about">Our Story</Link>
                <Link to="/contact">Contact Us</Link>
                <Link to="/login">My Account</Link>
              </div>
            </div>
            <div>
              <h3>Our Dairy</h3>
              <div className="footer-links">
                {categories.slice(0, 5).map((c) => (
                  <Link key={c.slug} to="/products" search={{ category: c.slug, q: "" }}>
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3>We’re here for you</h3>
              <div className="footer-links">
                <span>Trichy, Tamil Nadu</span>
                <a href="tel:+919988776655">+91 99887 76655</a>
                <a href="mailto:vethaa@gmail.com">vethaa@gmail.com</a>
                <Link to="/contact">
                  Get in touch <ArrowRight size={12} className="inline" />
                </Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Vethaa Dairy. All rights reserved.</span>
            <span>Made with care. Delivered with freshness.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
export function Rating({ rating, reviews }) {
  return (
    <div className="rating">
      <Star />
      <Star />
      <Star />
      <Star />
      <Star />
      <strong>{rating}</strong>
      <span>({reviews})</span>
    </div>
  );
}
export function ProductCard({ product: p }) {
  const { add } = useCart();
  return (
    <article className="product-card">
      <Link
        className="product-photo"
        to="/products/$productId"
        params={{ productId: p.id }}
        aria-label={`View details for ${p.name}`}
      >
        <img src={p.image} alt={p.name} loading="lazy" />
        {p.badge && <span className="product-badge">{p.badge}</span>}
      </Link>
      <div className="product-info">
        <div className="product-category">
          {categories.find((c) => c.slug === p.category)?.name}{" "}
          <span className="text-primary">• In stock</span>
        </div>
        <Link to="/products/$productId" params={{ productId: p.id }}>
          <h3>{p.name}</h3>
        </Link>
        <div className="product-size">{p.size} • Fresh & natural</div>
        <Rating rating={p.rating} reviews={p.reviews} />
        <div className="product-bottom">
          <div>
            <span className="price">{money(p.price)}</span>
            <span className="old-price">{money(p.originalPrice)}</span>
          </div>
          <Button
            variant="outline"
            className="text-primary border-primary/30 bg-accent/50"
            onClick={() => add(p.id)}
            aria-label={`Add ${p.name} to cart`}
          >
            <Plus /> Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
}
export function Quantity({ value, onChange }) {
  return (
    <div className="quantity">
      <Button
        variant="ghost"
        size="icon"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
      >
        <Minus size={13} />
      </Button>
      <span aria-live="polite">{value}</span>
      <Button
        variant="ghost"
        size="icon"
        disabled={value >= 99}
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        <Plus size={13} />
      </Button>
    </div>
  );
}
export function PageHeading({ title, description }) {
  return (
    <section className="page-heading">
      <div className="store-width">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / {title}
        </div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
export function TrustStrip() {
  return (
    <div className="store-width trust-strip">
      {[
        { icon: Milk, title: "Farm Fresh, Every Day", text: "From our farms to your family" },
        { icon: Leaf, title: "100% Pure & Natural", text: "Nothing added. Nothing taken away." },
        { icon: Truck, title: "Freshness at Your Door", text: "Delivered with love and care" },
        { icon: ShieldCheck, title: "Quality You Can Trust", text: "Goodness in every drop" },
      ].map(({ icon: Icon, title, text }) => (
        <div className="trust-item" key={title}>
          <Icon />
          <div>
            <strong>{title}</strong>
            <small>{text}</small>
          </div>
        </div>
      ))}
    </div>
  );
}
export function Summary({ checkout = false }) {
  const { amounts } = useCart();
  return (
    <aside className="summary">
      <h2>Order summary</h2>
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{money(amounts.subtotal)}</span>
      </div>
      <div className="summary-row">
        <span>Delivery</span>
        <span>{amounts.delivery === 0 ? "FREE" : money(amounts.delivery)}</span>
      </div>
      <div className="summary-row text-primary">
        <span>You save</span>
        <span>{money(amounts.discount)}</span>
      </div>
      <div className="summary-row summary-total">
        <span>Total</span>
        <span>{money(amounts.total)}</span>
      </div>
      <p className="text-xs text-muted-foreground">
        Savings are included in product prices. Free delivery from ₹500.
      </p>
      {!checkout && (
        <Button asChild className="h-11">
          <Link to="/checkout">
            Proceed to Checkout <ArrowRight />
          </Link>
        </Button>
      )}
    </aside>
  );
}
