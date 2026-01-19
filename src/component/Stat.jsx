function Stat({ title, value, color }) {
  return (
    <div style={{ textAlign: "center", minWidth: "120px" }}>
      <div style={{ fontSize: "26px", fontWeight: "700", color }}>
        {value}
      </div>
      <div style={{ color: "#666" }}>{title}</div>
    </div>
  );
}

export default Stat;
