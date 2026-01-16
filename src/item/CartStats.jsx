import { useSelector } from "react-redux";

export default function CartStats() {
  const items = useSelector((s) => s.cart.items);
  
  const totalItems = items.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const averagePrice = items.length > 0 ? (totalPrice / items.length).toFixed(2) : 0;

  return (
    <div style={{
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "8px",
      marginBottom: "20px",
      border: "1px solid #dee2e6"
    }}>
      <h3 style={{ marginTop: "0", color: "#495057" }}>📊 Статистика корзины</h3>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
        gap: "15px" 
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#007bff" }}>
            {items.length}
          </div>
          <div style={{ color: "#6c757d" }}>Позиций</div>
        </div>
        
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#28a745" }}>
            {totalItems}
          </div>
          <div style={{ color: "#6c757d" }}>Товаров</div>
        </div>
        
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#17a2b8" }}>
            {averagePrice}₽
          </div>
          <div style={{ color: "#6c757d" }}>Средняя цена</div>
        </div>
        
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#dc3545" }}>
            {totalPrice}₽
          </div>
          <div style={{ color: "#6c757d" }}>Общая сумма</div>
        </div>
      </div>
    </div>
  );
}