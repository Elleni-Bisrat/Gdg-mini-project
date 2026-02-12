import API from "../api/api";

export default function Checkout() {

  const placeOrder = async () => {
    await API.post("/orders/create");
    alert("Order placed successfully!");
  };

  return (
    <div className="container">
      <h1>Checkout</h1>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}
