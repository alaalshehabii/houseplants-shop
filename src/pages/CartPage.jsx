import { useSelector } from "react-redux";
import Header from "../components/Header";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const totalCost = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div>
      <Header />

      <h2 style={{ textAlign: "center", marginTop: 20 }}>Your Cart</h2>

      <p style={{ textAlign: "center" }}>Total Items: {totalQuantity}</p>
      <p style={{ textAlign: "center" }}>Total Cost: ${totalCost}</p>

      <div className="cart-container">
        {items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="page-buttons">
        <button onClick={() => alert("Coming Soon!")}>Checkout</button>

        <Link to="/products">
          <button>Continue Shopping</button>
        </Link>
      </div>
    </div>
  );
}

export default CartPage;
