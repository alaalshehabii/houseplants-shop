import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const total = useSelector((state) => state.cart.totalQuantity);

  return (
    <header>
      <Link to="/products">Products</Link>

      <Link to="/cart">
        🛒 Cart ({total})
      </Link>
    </header>
  );
}

export default Header;
