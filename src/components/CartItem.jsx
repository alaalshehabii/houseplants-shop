import { useDispatch } from "react-redux";
import { incrementItem, decrementItem, deleteItem } from "../redux/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} />

      <div>
        <h4>{item.name}</h4>
        <p>${item.price}</p>
      </div>

      <div>
        <button onClick={() => dispatch(decrementItem(item.id))}>-</button>
        <span style={{ margin: "0 10px" }}>{item.quantity}</span>
        <button onClick={() => dispatch(incrementItem(item.id))}>+</button>
      </div>

      <button className="delete" onClick={() => dispatch(deleteItem(item.id))}>
        Delete
      </button>
    </div>
  );
}

export default CartItem;
