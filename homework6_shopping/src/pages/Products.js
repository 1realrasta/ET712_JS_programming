
import React from "react";
import ProductCard from "../components/ProductCard";

function Products({ products, addToCart }) {
  return (
    <div className="products-page">
      <h1>Our Products</h1>

      <img
        src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1000"
        alt="Shopping products"
        className="page-image"
      />

      <p>
        Explore our collection of technology and
        electronics. From laptops to headphones,
        we have something for everyone.
      </p>

      <h2>Interesting Shopping Fact</h2>

      <p>
        Many online stores use recommendation systems
        to suggest products based on customer interests
        and previous shopping activity.
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
