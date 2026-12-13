import { useState,useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { shopCollections, shopProducts } from "../data/shopProducts";
import "./OnlineOrders.css";

function OnlineOrders() {
  const { category } = useParams();
 useEffect(() => {
  if (category) {
    window.scrollTo(0, 0);
  }
}, [category]);
  const currentCollection = shopCollections.find(
    (item) => item.slug === category
  );

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [message, setMessage] = useState("");
  const [sizeSelections, setSizeSelections] = useState({});
  const [messageType, setMessageType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const products = category
    ? shopProducts.filter((product) => product.collection === category)
    : [];

    const selectedOrderSize = selectedProduct?.sizes.find(
  (size) => size.name === selectedSize);

  function chooseProduct(product, sizeName) {
  setSelectedProduct(product);
  setSelectedSize(sizeName);
  setMessage("");

  setTimeout(() => {
    document
      .getElementById("order-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
}

 async function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  setMessage("");
  setIsSubmitting(true);

  const orderDetails = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    address: formData.get("address"),
    productId: selectedProduct.id,
    size: selectedSize,
    quantity: Number(formData.get("quantity")),
  };

  try {
   const response = await fetch(
  "https://sri-venkateshwara-stone-work-website.onrender.com/api/orders",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderDetails),
  }
);

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Could not submit the order.");
    }

    form.reset();
    setMessageType("success");
    setMessage(
      "We’ll contact you shortly through WhatsApp or email to confirm the details."
    );
  } catch (error) {
    setMessageType("error");
    setMessage(error.message || "Could not submit the order. Please try again.");
  } finally {
    setIsSubmitting(false);
  }
}

  if (!category) {
    return (
     <section className="shop-page" id="shop">
        <div className="shop-heading">
          <p className="eyebrow"><span /> Sri Venkateshwara Stone Work</p>
          <h1>
            Shop our <em>collections.</em>
          </h1>
          <p>Choose a collection to explore products, sizes and prices.</p>
        </div>

        <div className="shop-collection-grid">
      {shopCollections.map((collection) => (
  <Link
    className="shop-collection-card"
    to={`/shop/${collection.slug}`}
    key={collection.slug}
  >
    <div className="shop-collection-photo">
      <img src={collection.image} alt={collection.name} />
    </div>

    <div className="shop-collection-content">
     
      <h2>{collection.name}</h2>
      <p>{collection.description}</p>
      <span className="shop-card-link">View collection ↗</span>
    </div>
  </Link>
))}
        </div>
      </section>
    );
  }

  if (!currentCollection) {
    return (
      <section className="shop-page" id="shop">
        <p>We couldn’t find that shop collection.</p>
        <Link to="/shop">Browse all collections</Link>
      </section>
    );
  }

  return (
   <section className="shop-page" id="shop">
      <div className="shop-breadcrumb">
        <a href="/#shop">Shop</a>
        <span>/</span>
        <span>{currentCollection.name}</span>
      </div>

      <div className="shop-heading">
        <p className="eyebrow"><span /> Shop collection</p>
        <h1>{currentCollection.name}</h1>
        <p>{currentCollection.description}</p>
      </div>

      {products.length === 0 ? (
        <p>Products for this collection will be added soon.</p>
      ) : (
        <div className="shop-product-grid">
         {products.map((product) => {
  const selectedSizeName =
    sizeSelections[product.id] ?? product.sizes[0]?.name;

  const selectedSize =
    product.sizes.find((size) => size.name === selectedSizeName) ??
    product.sizes[0];

  return (
    <article className="shop-product-card" key={product.id}>
      <div className="shop-product-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="shop-product-info">
        <h2>{product.name}</h2>
        <p>{product.description}</p>

        {selectedSize?.price != null && (
          <div className="shop-price">
            {selectedSize.originalPrice != null && (
              <del>
                ₹{selectedSize.originalPrice.toLocaleString("en-IN")}
              </del>
            )}
            <strong>₹{selectedSize.price.toLocaleString("en-IN")}</strong>
          </div>
        )}

        <label htmlFor={`size-${product.id}`}>Choose size</label>
        <select
          id={`size-${product.id}`}
          value={selectedSizeName}
          onChange={(event) =>
            setSizeSelections((current) => ({
              ...current,
              [product.id]: event.target.value,
            }))
          }
        >
          {product.sizes.map((size) => (
            <option value={size.name} key={size.name}>
              {size.name}
            </option>
          ))}
        </select>

        <button
          className="shop-order-button"
          onClick={() => chooseProduct(product, selectedSizeName)}
        >
          Order this item <span>↗</span>
        </button>
      </div>
    </article>
  );
})}
        </div>
      )}

      {selectedProduct && (
        <section className="shop-order-form-section" id="order-form">
          <p className="eyebrow"><span /> Order request</p>
          <h2>{selectedProduct.name}</h2>
          <p>
  Selected size: <strong>{selectedSize}</strong>
  {selectedOrderSize?.price != null && (
    <>
      {" — "}
      {selectedOrderSize.originalPrice != null && (
        <del>
          ₹{selectedOrderSize.originalPrice.toLocaleString("en-IN")}{" "}
        </del>
      )}
      <strong>
        ₹{selectedOrderSize.price.toLocaleString("en-IN")}
      </strong>
      {" per item"}
    </>
  )}
</p>

          <form className="shop-order-form" onSubmit={handleSubmit}>
            <input
              type="hidden"
              name="product"
              value={selectedProduct.name}
              readOnly
            />

            <label>
              Your name
              <input name="name" autoComplete="name" required />
            </label>

            <label>
              Phone or WhatsApp
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </label>

            <label>
              Quantity
              <input name="quantity" type="number" min="1" defaultValue="1" required />
            </label>

            <label className="shop-address-field">
              Delivery address
              <textarea name="address" rows="3" autoComplete="street-address" required />
            </label>

           <button
  className="shop-order-button"
  type="submit"
  disabled={isSubmitting}
>
  {isSubmitting ? "Submitting..." : "Submit order request"}
  {!isSubmitting && <span>↗</span>}
</button>
{isSubmitting && (
  <p className="shop-processing-message" role="status" aria-live="polite">
    Your order is processing. Please wait…
  </p>
)}
          </form>

       {message && (
  messageType === "success" ? (
    <div className="shop-success-message" role="status" aria-live="polite">
      <span className="shop-success-icon">✓</span>
      <div>
        <h3>Thank you for your order request!</h3>
        <p>{message}</p>
      </div>
    </div>
  ) : (
    <p className="shop-error-message" role="alert">
      {message}
    </p>
  )
)}
        </section>
      )}
    </section>
  );
}

export default OnlineOrders;