import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, Trash2, ArrowLeft } from "lucide-react";
import { useCart } from "../context/cart";
import { findProduct, money } from "../data/products.js";
import { PageHeading, Quantity, Summary } from "../components/store";
import { Button } from "../components/ui/button";
export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Shopping Cart | Vethaa Dairy" },
      { name: "description", content: "Review your fresh dairy favourites and shopping total." },
      { property: "og:title", content: "Your Shopping Cart | Vethaa Dairy" },
      { property: "og:description", content: "Fresh goodness, ready for your basket." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cart,
});
function Cart() {
  const { lines, update, remove } = useCart();
  return (
    <>
      <PageHeading title="Your shopping cart" description="A basket full of everyday goodness." />
      {!lines.length ? (
        <div className="empty-state">
          <ShoppingBag />
          <h2>Your basket is waiting.</h2>
          <p>Add a little fresh goodness to your day.</p>
          <Button asChild>
            <Link to="/products" search={{ q: "", category: "all" }}>
              Explore Fresh Dairy
            </Link>
          </Button>
        </div>
      ) : (
        <section className="section store-width cart-layout">
          <div>
            {lines.map((l) => {
              const p = findProduct(l.productId);
              if (!p) return null;
              return (
                <div className="cart-row" key={`${l.productId}-${l.size}`}>
                  <Link to="/products/$productId" params={{ productId: p.id }}>
                    <img src={p.image} alt={p.name} />
                  </Link>
                  <div>
                    <h3>{p.name}</h3>
                    <small>
                      {l.size} · {money(p.price)} each
                    </small>
                  </div>
                  <Quantity value={l.quantity} onChange={(n) => update(l.productId, l.size, n)} />
                  <span className="price">{money(p.price * l.quantity)}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => remove(l.productId, l.size)}
                  >
                    <Trash2 size={15} />
                  </Button>
                </div>
              );
            })}
            <Button asChild variant="ghost" className="mt-6 text-primary">
              <Link to="/products" search={{ q: "", category: "all" }}>
                <ArrowLeft /> Continue Shopping
              </Link>
            </Button>
          </div>
          <Summary />
        </section>
      )}
    </>
  );
}
