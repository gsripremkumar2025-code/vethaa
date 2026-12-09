import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, ShieldCheck, Heart, Sprout, BadgeCheck } from "lucide-react";
import { Button } from "../components/ui/button";
import { ProductCard, TrustStrip } from "../components/store";
import { categories, dairyCollectionImage, products } from "../data/products.js";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vethaa Dairy | Fresh Dairy, Pure by Nature" },
      {
        name: "description",
        content: "Shop fresh milk, pure ghee, curd and paneer from Vethaa Dairy in Trichy.",
      },
      { property: "og:title", content: "Vethaa Dairy | Fresh Dairy, Pure by Nature" },
      {
        property: "og:description",
        content: "Fresh dairy goodness for your everyday. Explore the Vethaa Dairy collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <img
          className="hero-image"
          src={dairyCollectionImage}
          alt="Vethaa's cow and tree animation"
        />
        <div className="store-width hero-content">
          <div className="eyebrow">
            <Leaf size={13} /> Pure goodness. Fresh beginnings.
          </div>
          <h1>
            Fresh Dairy Products
            <br />
            Delivered to{" "}
            <span>
              Your
              <br className="hidden md:block" /> Doorstep.
            </span>
          </h1>
          <p>
            From our farms to your family. Discover the taste of pure, fresh dairy — made with care,
            delivered with love.
          </p>
          <div className="hero-buttons">
            <Button asChild>
              <Link to="/products" search={{ q: "", category: "all" }}>
                Shop Fresh Dairy <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/about">Our Story</Link>
            </Button>
          </div>
          <div className="hero-footnote">
            <ShieldCheck size={14} /> Pure & natural <span className="mx-2">•</span> No
            preservatives <span className="mx-2">•</span> Always fresh
          </div>
        </div>
        <div className="hero-seal">
          <Sprout size={19} />
          <strong>100%</strong>
          <span>PURE GOODNESS</span>
        </div>
      </section>
      <TrustStrip />
      <section className="section store-width">
        <div className="section-heading">
          <div>
            <h2>Everyday goodness, your way.</h2>
            <p>Explore our range of fresh, wholesome dairy essentials.</p>
          </div>
          <Link className="text-link" to="/products" search={{ q: "", category: "all" }}>
            View all categories <ArrowRight size={14} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.slice(0, 8).map((c) => (
            <Link
              className="category-item"
              key={c.slug}
              to="/products"
              search={{ q: "", category: c.slug }}
            >
              <div className="category-image">
                <img src={c.image} alt={c.name} />
              </div>
              {c.name}
            </Link>
          ))}
        </div>
      </section>
      <section className="section store-width pt-3">
        <div className="section-heading">
          <div>
            <div className="eyebrow mb-2">Loved by families</div>
            <h2>Fresh favourites.</h2>
            <p>The everyday essentials our customers keep coming back for.</p>
          </div>
          <Link className="text-link" to="/products" search={{ q: "", category: "all" }}>
            Shop all products <ArrowRight size={14} />
          </Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      <section className="store-width section pt-0">
        <div className="offer-band">
          <div>
            <div className="eyebrow">
              <Leaf size={13} /> A little more goodness
            </div>
            <h2>Fresh essentials. Even fresher prices.</h2>
            <p>Save on your daily favourites, with free delivery on orders from ₹500.</p>
          </div>
          <Button asChild>
            <Link to="/products" search={{ q: "", category: "all" }}>
              Explore the collection <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="story-band section">
        <div className="store-width">
          <div className="section-heading justify-center text-center">
            <div>
              <div className="eyebrow mb-2">The Vethaa promise</div>
              <h2>Good dairy. Nothing less.</h2>
              <p>Because what you bring home to your family matters.</p>
            </div>
          </div>
          <div className="values-grid">
            <div>
              <Sprout />
              <h3>Pure by nature</h3>
              <p>Simple, wholesome dairy. We believe the best ingredients need nothing extra.</p>
            </div>
            <div>
              <Heart />
              <h3>Made with care</h3>
              <p>
                From the first drop of milk to the last spoonful of curd, care is at the heart of it
                all.
              </p>
            </div>
            <div>
              <BadgeCheck />
              <h3>Freshness first</h3>
              <p>A commitment to quality and freshness in every product that carries our name.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section store-width">
        <div className="section-heading">
          <div>
            <h2>A little love from our community.</h2>
            <p>Sample customer stories from everyday dairy lovers.</p>
          </div>
        </div>
        <div className="product-grid md:grid-cols-3">
          {[
            {
              quote:
                "The milk is so creamy and fresh. Our morning coffee just got better — the whole family loves it!",
              name: "Priya R.",
              place: "Trichy",
            },
            {
              quote:
                "The ghee has such a beautiful aroma. It reminds me of the homemade ghee I grew up with.",
              name: "Karthik S.",
              place: "Trichy",
            },
            {
              quote:
                "Fresh paneer and thick curd have become staples in our kitchen. Simple, honest dairy goodness.",
              name: "Meena V.",
              place: "Tamil Nadu",
            },
          ].map((t) => (
            <div className="testimonial" key={t.name}>
              <div className="text-gold mb-3">★★★★★</div>
              <p>“{t.quote}”</p>
              <strong>{t.name}</strong>
              <br />
              <small>{t.place} · Sample review</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
