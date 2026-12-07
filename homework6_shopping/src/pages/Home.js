
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to ShopZone!</h1>

      <img
        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000"
        alt="Online shopping"
        className="home-image"
      />

      <p>
        Welcome to ShopZone, your destination for
        quality electronics and everyday technology.
        Explore our products and find something you love!
      </p>

      <h2>Did You Know?</h2>

      <p>
        Online shopping has changed the way people
        purchase products. Today, customers can browse
        thousands of products and make purchases without
        ever leaving their homes. React helps developers
        build interactive shopping experiences like this one.
      </p>

      <Link to="/products" className="shop-button">
        Explore Products
      </Link>
    </div>
  );
}

export default Home;
