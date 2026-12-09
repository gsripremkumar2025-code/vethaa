import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories, products } from "../data/products.js";
import { PageHeading, ProductCard } from "../components/store";
import { Button } from "../components/ui/button";
export const Route = createFileRoute("/products/")({
  validateSearch: (search) => ({
    category: typeof search["category"] === "string" ? search["category"] : "all",
    q: typeof search["q"] === "string" ? search["q"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Shop Fresh Dairy | Vethaa Dairy" },
      {
        name: "description",
        content:
          "Explore 24 fresh dairy favourites. Shop milk, ghee, curd, butter, paneer and more.",
      },
      { property: "og:title", content: "Shop Fresh Dairy | Vethaa Dairy" },
      {
        property: "og:description",
        content: "Find your everyday dairy favourites in the Vethaa collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalogue,
});
function Catalogue() {
  const { category = "all", q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [sort, setSort] = useState("popular");
  const shown = products
    .filter(
      (p) =>
        (category === "all" || p.category === category) &&
        `${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase()),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : b.popularity - a.popularity,
    );
  return (
    <>
      <PageHeading
        title="Our dairy collection"
        description="Fresh, wholesome favourites for every day."
      />
      <section className="section store-width catalog-layout">
        <aside>
          <h3 className="mb-4 font-semibold">Shop by category</h3>
          <div className="category-filters">
            <Button
              variant={category === "all" ? "secondary" : "ghost"}
              onClick={() => void navigate({ search: { category: "all", q } })}
            >
              All Products
            </Button>
            {categories.map((c) => (
              <Button
                key={c.slug}
                variant={category === c.slug ? "secondary" : "ghost"}
                onClick={() => void navigate({ search: { category: c.slug, q } })}
              >
                {c.name}
              </Button>
            ))}
          </div>
        </aside>
        <div>
          <div className="catalog-toolbar">
            <input
              aria-label="Filter products by name"
              placeholder="Search the collection..."
              value={q}
              onChange={(e) =>
                void navigate({ search: { q: e.target.value, category }, replace: true })
              }
            />
            <span className="text-xs text-muted-foreground">{shown.length} products</span>
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="popular">Most popular</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
          {shown.length ? (
            <div className="product-grid">
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>Try another search or category.</p>
              <Button onClick={() => void navigate({ search: { q: "", category: "all" } })}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
