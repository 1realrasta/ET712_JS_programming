function Card({ product, onAddToCart, onViewDetails }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-card-content">
        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <h4>${product.price.toFixed(2)}</h4>

        <label>
          Quantity:
          <input
            type="number"
            min="1"
            defaultValue="1"
            id={`quantity-${product.id}`}
          />
        </label>

        <button
          onClick={() => {
            const quantity = Number(
              document.getElementById(`quantity-${product.id}`).value
            );

            onAddToCart(product, quantity);
          }}
        >
          ADD TO CART
        </button>

        <button onClick={() => onViewDetails(product)}>
          VIEW DETAILS
        </button>
      </div>
    </div>
  );
}

export default Card;