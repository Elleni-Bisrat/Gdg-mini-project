import API from "../api/api";

export default function ProductCard({ product }) {
  const addToCart = async () => {
    try {
      await API.post("/cart/add", {
        productId: product._id,
        quantity: 1,
      });
      alert("Added to cart");
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  return (
    <div className="card">
      <img
        src={product.imageUrl}
        alt={product.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />

      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>${product.price}</strong>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}
