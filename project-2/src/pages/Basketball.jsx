import Card from "../components/card";
import products from "../data/products";


function Basketball({ addToCart }) {
  return (
    <main className="sport-page">
      <h1>WHEELCHAIR BASKETBALL</h1>

      <p>
        Explore equipment designed for wheelchair basketball
        athletes at every level.
      </p>

      <section className="product-section">
        <h2>SHOP BASKETBALL EQUIPMENT</h2>

        <div className="product-grid">
          {products.map((product) => (
  <Card
    key={product.id}
    product={product}
    onAddToCart={addToCart}
    onViewDetails={() => {}}
  />
))}
        </div>
      </section>
    </main>
  );
}

export default Basketball;
