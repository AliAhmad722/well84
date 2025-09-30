"use client";

import { useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  desc: string;
  images: string[];
};

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Relaxed Linen Shirt",
    price: 69.99,
    desc: "Lightweight linen shirt — breathable & stylish for summer days.",
    images: [
      "https://images.unsplash.com/photo-1520975917376-3a2d6d4e5a8a?w=1200&q=60",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60",
    ],
  },
  {
    id: "p2",
    name: "Tailored Blazer",
    price: 149.99,
    desc: "Smart tailored blazer with modern cut — pairs well with jeans or trousers.",
    images: [
      "https://images.unsplash.com/photo-1520975917376-3a2d6d4e5a8a?w=1200&q=60",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60",
    ],
  },
  {
    id: "p3",
    name: "Casual Knit Sweater",
    price: 59.99,
    desc: "Cozy knit sweater with soft fibers — perfect for cool evenings.",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200&q=60",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60",
    ],
  },
  {
    id: "p4",
    name: "Comfort Denim",
    price: 89.5,
    desc: "Classic denim with comfortable stretch and modern fit.",
    images: [
      "https://images.unsplash.com/photo-1530845649486-6b3f6b8b1f4f?w=1200&q=60",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60",
    ],
  },
  {
    id: "p5",
    name: "Minimal Sneakers",
    price: 79.0,
    desc: "Versatile sneakers with minimalist design, daily comfort.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=60",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60",
    ],
  },
  {
    id: "p6",
    name: "Classic Trench Coat",
    price: 189.0,
    desc: "Timeless trench coat with water-resistant finish.",
    images: [
      "https://images.unsplash.com/photo-1520975917376-3a2d6d4e5a8a?w=1200&q=60",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&q=60",
    ],
  },
];

export default function InspiredStorePage() {
  const [products] = useState<Product[]>(PRODUCTS);
  const [selected, setSelected] = useState<Product | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});

  function openDetail(p: Product) {
    setSelected(p);
  }

  function closeDetail() {
    setSelected(null);
  }

  function addToCart(p: Product) {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    alert(`${p.name} added to cart`);
  }

  function cartCount() {
    return Object.values(cart).reduce((s, v) => s + v, 0);
  }

  return (
    <main>
      <div className="container">
        {/* header */}
        <header className="header">
          <div className="brand">
            <div className="logo">AA</div>
            <div>
              <div style={{ fontWeight: 800 }}>Ali Ahmad Fashion</div>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>Minimal • Modern • Timeless</div>
            </div>
          </div>

          <nav className="nav" aria-label="Main navigation">
            <a href="#">New In</a>
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Sale</a>
            <a href="#">Contact</a>
            <div style={{ marginLeft: 12, padding: "8px 12px", borderRadius: 8, background: "rgba(0,0,0,0.04)" }}>
              Cart ({cartCount()})
            </div>
          </nav>
        </header>

        {/* hero */}
        <section className="hero">
          <div className="hero-left">
            <div className="hero-title">New season — minimal essentials</div>
            <div className="hero-sub">Handpicked styles focusing on fit, fabric, and timeless design. Free shipping over $100.</div>
          </div>
          <div className="hero-right" aria-hidden>
            <img src="https://images.unsplash.com/photo-1520975917376-3a2d6d4e5a8a?w=1200&q=60" alt="hero" style={{ width: 420, height: 320, objectFit: "cover", borderRadius: 12 }} />
          </div>
        </section>

        {/* products */}
        <section>
          <div className="products" role="list">
            {products.map((p) => (
              <article key={p.id} className="card" role="listitem">
                <img src={p.images[0]} alt={p.name} className="card-img" />
                <div className="card-body">
                  <div className="product-name">{p.name}</div>
                  <div className="product-desc">{p.desc}</div>
                  <div className="product-row">
                    <div className="price">${p.price.toFixed(2)}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-outline" onClick={() => openDetail(p)}>View</button>
                      <button className="btn btn-shop" onClick={() => addToCart(p)}>Add</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer">© {new Date().getFullYear()} Ali Ahmad — Inspired store layout (not a copy)</footer>
      </div>

      {/* product modal */}
      {selected && (
        <div className="modal-backdrop" onClick={closeDetail}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-left">
              <img src={selected.images[0]} alt={selected.name} style={{ width: "100%", borderRadius: 10, objectFit: "cover" }} />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {selected.images.map((src, i) => (
                  <img key={i} src={src} alt={`thumb-${i}`} style={{ width: 72, height: 54, objectFit: "cover", borderRadius: 8, cursor: "pointer" }} />
                ))}
              </div>
            </div>
            <div className="modal-right">
              <h2 style={{ margin: 0 }}>{selected.name}</h2>
              <div style={{ marginTop: 8, fontWeight: 800 }}>${selected.price.toFixed(2)}</div>
              <p style={{ color: "var(--muted)", marginTop: 10 }}>{selected.desc}</p>

              <div style={{ marginTop: 16 }}>
                <button className="btn btn-shop" onClick={() => { addToCart(selected); closeDetail(); }}>Add to cart</button>
                <button className="btn" style={{ marginLeft: 8 }} onClick={closeDetail}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
