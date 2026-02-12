import { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    API.get("/cart")
      .then(res => setCart(res.data.items))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1>Your Cart</h1>

      {cart.map(item => (
        <div key={item._id}>
          {item.product.name} - {item.quantity}
        </div>
      ))}

      <Link to="/checkout">
        <button>Checkout</button>
      </Link>
    </div>
  );
}
