import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function ProductCard({ plant }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);

  const added = items.some(i => i.id === plant.id);

  return (
    <div className="card">
      <img src={plant.img} alt={plant.name} />

      <h3>{plant.name}</h3>
      <p>${plant.price}</p>

      <button disabled={added} onClick={() => dispatch(addToCart(plant))}>
        {added ? "Added" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
