import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/cart";
import { findProduct, money } from "../data/products.js";
import { PageHeading, Summary } from "../components/store";
import { Button } from "../components/ui/button";
export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Sample Checkout | Vethaa Dairy" },
      {
        name: "description",
        content:
          "Preview the Vethaa Dairy delivery and payment experience. No real payments or orders.",
      },
      { property: "og:title", content: "Sample Checkout | Vethaa Dairy" },
      {
        property: "og:description",
        content: "A frontend-only dairy shopping checkout demonstration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});
function Checkout() {
  const { lines, amounts, clear } = useCart();
  const [payment, setPayment] = useState("cod");
  const [order, setOrder] = useState(null);
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setOrder({
      name: String(data.get("name")),
      total: amounts.total,
      items: lines.map((l) => `${findProduct(l.productId)?.name} × ${l.quantity}`),
      reference: `VD-${Date.now().toString().slice(-7)}`,
    });
    clear();
  }
  if (order)
    return (
      <section className="store-width section">
        <div className="empty-state">
          <CheckCircle2 />
          <div className="eyebrow mb-3">Sample order confirmation</div>
          <h1>Thank you, {order.name}!</h1>
          <p>Your sample order is complete. No real order was placed and no payment was taken.</p>
          <div className="summary max-w-md mx-auto text-left">
            <h2>{order.reference}</h2>
            {order.items.map((item) => (
              <p key={item} className="text-sm">
                {item}
              </p>
            ))}
            <div className="summary-row summary-total">
              <span>Sample total</span>
              <span>{money(order.total)}</span>
            </div>
          </div>
          <Button asChild className="mt-6">
            <Link to="/products" search={{ q: "", category: "all" }}>
              Continue Shopping
            </Link>
          </Button>
        </div>
      </section>
    );
  if (!lines.length)
    return (
      <div className="empty-state">
        <ShoppingBag />
        <h1>Your cart is empty</h1>
        <p>Add your favourites before checking out.</p>
        <Button asChild>
          <Link to="/products" search={{ q: "", category: "all" }}>
            Shop Fresh Dairy
          </Link>
        </Button>
      </div>
    );
  return (
    <>
      <PageHeading title="Checkout" description="Your fresh favourites, one step closer." />
      <section className="section store-width cart-layout">
        <form onSubmit={submit}>
          <h2 className="text-2xl mb-6">Delivery details</h2>
          <div className="form-grid">
            <Field label="Full name" name="name" autoComplete="name" />
            <Field
              label="Mobile number"
              name="mobile"
              type="tel"
              pattern="[0-9]{10}"
              title="Enter a 10-digit mobile number"
              autoComplete="tel"
            />
            <Field label="Email address" name="email" type="email" wide autoComplete="email" />
            <label className="field field-wide">
              Delivery address
              <textarea name="address" required rows={3} autoComplete="street-address" />
            </label>
            <Field label="City" name="city" autoComplete="address-level2" />
            <Field label="State" name="state" autoComplete="address-level1" />
            <Field
              label="Pincode"
              name="pincode"
              pattern="[0-9]{6}"
              title="Enter a 6-digit pincode"
              autoComplete="postal-code"
            />
          </div>
          <h2 className="text-2xl mt-9">Payment method</h2>
          <div className="payment-options">
            {[
              { id: "cod", name: "Cash on Delivery" },
              { id: "upi", name: "UPI" },
              { id: "card", name: "Credit / Debit Card" },
            ].map((p) => (
              <label key={p.id}>
                <input
                  type="radio"
                  name="payment"
                  value={p.id}
                  checked={payment === p.id}
                  onChange={() => setPayment(p.id)}
                />
                {p.name}
              </label>
            ))}
          </div>
          <p className="demo-note">
            Demonstration only. Please use sample contact details. Nothing is submitted or stored,
            and no payment will be taken.{" "}
            {payment !== "cod" ? "Do not enter real payment information." : ""}
          </p>
          <Button type="submit" className="h-11">
            Place Sample Order · {money(amounts.total)}
          </Button>
        </form>
        <div>
          <div className="mb-5">
            {lines.map((l) => (
              <div key={`${l.productId}-${l.size}`} className="summary-row">
                <span>
                  {findProduct(l.productId)?.name} × {l.quantity}
                </span>
                <strong>{money((findProduct(l.productId)?.price ?? 0) * l.quantity)}</strong>
              </div>
            ))}
          </div>
          <Summary checkout />
        </div>
      </section>
    </>
  );
}
function Field({ label, name, type = "text", wide = false, ...rest }) {
  return (
    <label className={`field ${wide ? "field-wide" : ""}`}>
      {label}
      <input required name={name} type={type} {...rest} />
    </label>
  );
}
