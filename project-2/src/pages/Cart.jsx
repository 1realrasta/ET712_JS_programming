function Cart({ cartItems }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="cart-page">
      <h1>YOUR SHOPPING CART</h1>

      {cartItems.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>Price: ${item.price.toFixed(2)}</p>

              <p>Quantity: {item.quantity}</p>

              <p>
                Subtotal: $
                {(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <h2>Cart Total: ${totalPrice.toFixed(2)}</h2>
        </div>
      )}
    </main>
  );
}

export default Cart;