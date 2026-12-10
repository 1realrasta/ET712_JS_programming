import { useState } from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Basketball from "./pages/Basketball";
import Tennis from "./pages/Tennis";
import Softball from "./pages/Softball";
import Racing from "./pages/Racing";
import Volleyball from "./pages/Volleyball";
import Fitness from "./pages/Fitness";
import Cart from "./pages/Cart";

function App() {
  const [cartItems, setCartItems] = useState([]);

function addToCart(product, quantity) {
  setCartItems((currentItems) => {
    const existingItem = currentItems.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      return currentItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }

    return [...currentItems, { ...product, quantity }];
  });
}
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
  path="/basketball"
  element={<Basketball addToCart={addToCart} />}
/>
        <Route path="/tennis" element={<Tennis />} />
        <Route path="/softball" element={<Softball />} />
        <Route path="/racing" element={<Racing />} />
        <Route path="/volleyball" element={<Volleyball />} />
        <Route path="/fitness" element={<Fitness />} />
        <Route
  path="/cart"
  element={<Cart cartItems={cartItems} />}
/>
      </Routes>
    </>
  );
}

export default App;