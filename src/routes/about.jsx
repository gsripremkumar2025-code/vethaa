import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";
import { PageHeading, TrustStrip } from "../components/store";
import { Button } from "../components/ui/button";
import { dairyCollectionImage } from "../data/products.js";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | Vethaa Dairy" },
      {
        name: "description",
        content:
          "Meet Vethaa Dairy, a Trichy dairy brand celebrating simple, fresh, wholesome goodness.",
      },
      { property: "og:title", content: "Our Story | Vethaa Dairy" },
      {
        property: "og:description",
        content: "Pure by nature. Made with care. Discover the Vethaa promise.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});
function About() {
  return (
    <>
      <PageHeading title="Our story" description="Simple goodness. Honest care. Vethaa Dairy." />
      <section className="section store-width detail-grid">
        <div className="prose-store">
          <div className="eyebrow">
            <Leaf size={14} /> Rooted in everyday goodness
          </div>
          <h2>Good dairy brings us together.</h2>
          <p>
            At Vethaa Dairy, we believe the simplest things often matter the most: a warm cup of
            milk, a spoonful of fragrant ghee, a home-cooked meal shared with family.
          </p>
          <p>
            Based in Trichy, our brand celebrates the everyday goodness of dairy. Our collection
            brings together fresh milk, thick curd, creamy butter, paneer and traditional favourites
            for your kitchen.
          </p>
          <h2>Our mission</h2>
          <p>
            To make fresh, wholesome dairy an easy part of every family’s day, with care and quality
            at the heart of every product.
          </p>
          <h2>Our vision</h2>
          <p>
            To be a trusted name in everyday dairy, bringing families closer to the simple pleasure
            of fresh food.
          </p>
          <h2>Our promise</h2>
          <p>
            Freshness, thoughtful ingredients and honest care. These are the values behind Vethaa
            Dairy — pure by nature, made for your everyday.
          </p>
          <Button asChild className="mt-5">
            <Link to="/products" search={{ q: "", category: "all" }}>
              Explore Our Dairy
            </Link>
          </Button>
        </div>
        <img
          className="detail-image"
          src={dairyCollectionImage}
          alt="Vethaa's cow and tree animation"
        />
      </section>
      <TrustStrip />
    </>
  );
}
