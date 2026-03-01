import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


function ProductCards({ products }) {
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(12);

  const loadMore = () => setVisibleCount((prev) => prev + 8);

  function formatDate(date) {
    if (!date) return "";

    const now = new Date();
    const d = new Date(date);

    const diffTime = now - d;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0 && d.getDate() === now.getDate()) return "Today";
    if (
      diffDays === 1 ||
      (diffDays === 0 && d.getDate() === now.getDate() - 1)
    )
      return "Yesterday";

    return d.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  }

  return (
    <>
      {/* Bootstrap row + custom container */}
      <div className="products-container row mb-5">
        {products.slice(0, visibleCount).map((product, index) => (
          <div
            key={index}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          >
            <div
              className="product-card"
              onClick={() => {
                navigate(`/item/${product.id}`);
              }}
            >
              <div className="wishlist-icon">
                <i className="bi bi-heart"></i>
              </div>
              <img
                className="product-img"
                src={product?.images[0]}
                alt={product?.title || "product"}
              />
              <div className="product-text h-100">
                <span className="product-price mt-3">
                  ₹{" "}
                  {(
                    typeof product?.price === "string"
                      ? Number(product.price)
                      : product?.price
                  )?.toLocaleString("en-IN")}
                </span>
                <span className="text-dark fs-6">
                  {product?.year}-{product?.km}
                </span>
                <span className="text-muted d-inline-block text-truncate prod-title">
                  {product.title}
                </span>
                <p className="d-flex location-paragraph justify-content-between">
                  {product.location ? product.location : product.state}
                  <span className="ms-auto">
                    {formatDate(product.createdAt)}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < products.length && (
        <div className="load-more-wrapper">
          <button className="btn btn-outline-primary" onClick={loadMore}>
            Load More
          </button>
        </div>
      )}
    </>
  );
}

export default ProductCards;