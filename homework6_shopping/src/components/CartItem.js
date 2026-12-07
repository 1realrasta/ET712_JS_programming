
import React from "react";

function CartItem({ item, removeFromCart }) {
  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.name}
      />

      <div className="cart-item-info">
        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <h4>${item.price.toFixed(2)}</h4>

        <button onClick={() => removeFromCart(item.id)}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
