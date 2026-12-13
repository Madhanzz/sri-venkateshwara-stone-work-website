import { useState } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    name: "Stone Benches",
    slug: "stone-benches",
    type: "Garden",
    category: "garden",
    number: "01",
    image: "/images/stone-benches/bench-1.jpeg",
  },
  {
    name: "Stone Pergolas",
    slug: "stone-pergolas",
    type: "Outdoor structures",
    category: "garden",
    number: "02",
    image: "/images/stone-pergolas/pergola-1.jpeg",
  },
  {
    name: "Round Pillars",
    slug: "round-pillars",
    type: "Architectural",
    category: "architectural",
    number: "03",
    image: "/images/round-pillars/rpillar-1.jpeg",
  },
  {
    name: "Square Pillars",
    slug: "square-pillars",
    type: "Architectural",
    category: "architectural",
    number: "04",
    image: "/images/square-pillars/pillar-1.jpeg",
  },
  {
    name: "Mandapam",
    slug: "mandapams",
    type: "Temple & heritage",
    category: "temple",
    number: "05",
    image: "/images/mandapams/mandapam-1.jpg",
  },
  {
    name: "Custom Stonework",
    slug: "custom-stonework",
    type: "Made to order",
    category: "custom",
    number: "06",
    image: "/images/custom-stonework/work-1.jpeg",
  },
  {
  name: "Temple Works",
  slug: "temple-works",
  type: "Temple structures",
  category: "temple",
  number: "07",
  image: "/images/temple-works/temple-1.jpeg",
},
{
  name: "Tulasi",
  slug: "tulasi",
  type: "Garden feature",
  category: "garden",
  number: "08",
  image: "/images/tulasi/tulasi-1.jpeg",
},
{
  name: "Samadhi",
  slug: "samadhi",
  type: "Memorial stonework",
  category: "architectural",
  number: "09",
  image: "/images/samadhi/samadhi-1.jpeg",
},
];

const filters = [
  ["all", "All work"],
  ["garden", "Garden"],
  ["architectural", "Architectural"],
  ["temple", "Temple & heritage"],
  ["custom", "Custom"],
];

function WorkCollection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProducts =
    activeFilter === "all"
      ? products
      : products.filter((product) => product.category === activeFilter);

  return (
    <section className="section-wrap" id="collection">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> Sri Venkateshwara Stone Work</p>
          <h2>
            Our stonework.
            <br />
            <em>Made to last.</em>
          </h2>
        </div>

        <p className="section-intro">
          Explore our work for gardens, homes and sacred spaces. Select a
          collection to see more photos and details.
        </p>
      </div>

      <div className="filter-row" aria-label="Filter stonework">
        {filters.map(([value, label]) => (
          <button
            key={value}
            className={activeFilter === value ? "filter active" : "filter"}
            onClick={() => setActiveFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <Link
            className="product-card"
            to={`/work/${product.slug}`}
            key={product.slug}
          >
            <div className={`product-art art-${product.category}`}>
              <img
                src={product.image}
                alt={product.name}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 1,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <span className="product-number">{product.number}</span>

              <span className="view-product">
                View work <b>↗</b>
              </span>
            </div>

            <div className="product-meta">
              <div>
                <h3>{product.name}</h3>
                <p>{product.type}</p>
              </div>
              <span className="card-arrow">↗</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default WorkCollection;