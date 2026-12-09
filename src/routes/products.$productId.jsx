import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Truck, ShieldCheck } from "lucide-react";
import { findProduct, products, money } from "../data/products.js";
import { ProductCard, Quantity, Rating } from "../components/store";
import { Button } from "../components/ui/button";
import { useCart } from "../context/cart";
export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = findProduct(params.productId);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData: p }) => ({
    meta: [
      { title: p ? `${p.name} | Vethaa Dairy` : "Product unavailable | Vethaa Dairy" },
      { name: "description", content: p?.description ?? "Explore fresh dairy at Vethaa Dairy." },
      {
        property: "og:title",
        content: p ? `${p.name} | Vethaa Dairy` : "Product unavailable | Vethaa Dairy",
      },
      {
        property: "og:description",
        content: p?.description ?? "Explore fresh dairy at Vethaa Dairy.",
      },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Detail,
});
function Detail() {
  const p = Route.useLoaderData();
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(p.size);
  const { add } = useCart();
  const navigate = useNavigate();
  return (
    <div className="store-width section">
      <div className="breadcrumb">
        <Link to="/">Home</Link> /{" "}
        <Link to="/products" search={{ q: "", category: "all" }}>
          Shop
        </Link>{" "}
        / {p.name}
      </div>
      <div className="detail-grid">
        <img className="detail-image" src={p.image} alt={p.name} />
        <div className="detail-content">
          <div className="eyebrow">Pure, fresh dairy</div>
          <h1>{p.name}</h1>
          <Rating rating={p.rating} reviews={p.reviews} />
          <div>
            <span className="price">{money(p.price)}</span>
            <span className="old-price">{money(p.originalPrice)}</span>
          </div>
          <div className="stock">
            <Check size={13} className="inline" /> In stock · Fresh & natural
          </div>
          <p>{p.description}</p>
          <label className="text-xs font-semibold">Pack size</label>
          <div className="option-row">
            {p.sizes.map((s) => (
              <Button
                key={s}
                variant={size === s ? "secondary" : "outline"}
                onClick={() => setSize(s)}
              >
                {s}
              </Button>
            ))}
          </div>
          <label className="text-xs font-semibold">Quantity</label>
          <div className="option-row">
            <Quantity value={quantity} onChange={setQuantity} />
          </div>
          <div className="option-row">
            <Button className="h-11" onClick={() => add(p.id, quantity, size)}>
              Add to Cart · {money(p.price * quantity)}
            </Button>
            <Button
              className="h-11"
              variant="outline"
              onClick={() => {
                add(p.id, quantity, size);
                void navigate({ to: "/checkout" });
              }}
            >
              Buy Now
            </Button>
          </div>
          <p className="demo-note">
            Sample products and prices. Checkout is a demonstration; no real order or payment is
            processed.
          </p>
          <div className="detail-benefits">
            <span>
              <Truck size={14} className="inline mr-1" /> Free delivery from ₹500
            </span>
            <span>
              <ShieldCheck size={14} className="inline mr-1" /> Quality and freshness
            </span>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="section-heading">
          <h2>More everyday goodness.</h2>
        </div>
        <div className="product-grid">
          {products
            .filter((item) => item.id !== p.id)
            .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
            .slice(0, 4)
            .map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
        </div>
      </section>
    </div>
  );
}
