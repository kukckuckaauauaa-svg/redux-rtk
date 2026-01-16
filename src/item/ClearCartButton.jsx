import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../component/store/Store";



export default function ClearCartButton() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return null;
  }

  const handleClear = () => {
    if (window.confirm("Вы уверены, что хотите очистить всю корзину?")) {
      dispatch(clearCart());
    }
  };

  return (
    <button
      onClick={handleClear}
      style={{
        padding: "12px 24px",
        backgroundColor: "#dc3545",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "16px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        margin: "20px auto",
        display: "block"
      }}
    >
      🗑 Очистить корзину ({items.length} товаров)
    </button>
  );
};