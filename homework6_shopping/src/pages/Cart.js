
import React from "react";
import CartItem from "../components/CartItem";

function Cart({ cart, removeFromCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>

      <img
        src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1000"
        alt="Shopping cart"
        className="page-image"
      />

      <p>
        Review the products you have selected.
        You can remove items or check your total
        before completing your shopping.
      </p>

      <h2>Interesting Cart Fact</h2>

      <p>
        Online shopping carts allow customers to
        collect multiple products before checking
        out, making shopping more convenient.
      </p>

      {cart.length === 0 ? (
        <h3>Your cart is currently empty.</h3>
      ) : (
        cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            removeFromCart={removeFromCart}
          />
        ))
      )}

      <div className="cart-total">
        <h2>Total: ${total.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Cart;
