import API from "../api/api";

export default function ProductCard({ product }) {

  const addToCart = async () => {
    await API.post("/cart/add", {
      productId: product._id,
      quantity: 1
    });
    alert("Added to cart");
  };

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>${product.price}</strong>
      <strong>${product.imageUrl}</strong>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}
