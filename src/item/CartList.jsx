import { useSelector, useDispatch } from "react-redux";
import { decreaseQty, increaseQty, removeItem } from "../component/store/Store";
// import { decreaseQty, increaseQty, removeItem } from "../components/store/store";


export default function CartList() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();

  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (items.length === 0) {
    return (
      <div style={{ 
        padding: "40px", 
        textAlign: "center", 
        backgroundColor: "#f8f9fa",
        borderRadius: "8px"
      }}>
        <p style={{ fontSize: "18px", color: "#6c757d" }}>Корзина пуста</p>
        <p style={{ color: "#999" }}>Добавьте товары в корзину</p>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Корзина покупок 🧺 ({items.length} товаров)</h3>
      
      <div style={{ marginBottom: "15px" }}>
        <strong>Общая стоимость: </strong>
        <span style={{ fontSize: "24px", color: "#28a745", fontWeight: "bold" }}>
          {totalPrice}₽
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {items.map(item => (
          <div 
            key={item.id}
            style={{
              padding: "15px",
              border: "1px solid #dee2e6",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              backgroundColor: "white"
            }}
          >
            <div style={{ flex: 2 }}>
              <h4 style={{ margin: "0 0 5px 0" }}>{item.name}</h4>
              <p style={{ margin: "0", color: "#666" }}>Цена: {item.price}₽ за шт.</p>
              <p style={{ margin: "0", color: "#28a745", fontWeight: "bold" }}>
                Итого: {item.price * item.qty}₽
              </p>
            </div>

            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "10px",
              flex: 1,
              justifyContent: "center"
            }}>
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                disabled={item.qty <= 1}
                style={{
                  padding: "5px 10px",
                  backgroundColor: item.qty > 1 ? "#6c757d" : "#ccc",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: item.qty > 1 ? "pointer" : "not-allowed"
                }}
              >
                −
              </button>
              
              <span style={{ 
                padding: "5px 15px", 
                border: "1px solid #dee2e6", 
                borderRadius: "4px",
                minWidth: "50px",
                textAlign: "center"
              }}>
                {item.qty} шт.
              </span>
              
              <button
                onClick={() => dispatch(increaseQty(item.id))}
                style={{
                  padding: "5px 10px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                +
              </button>
            </div>

            <div style={{ flex: 1, textAlign: "right" }}>
              <button
                onClick={() => dispatch(removeItem(item.id))}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}