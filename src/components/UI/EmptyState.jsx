function EmptyState({ message }) {
  return (
    <div className="empty">
      <p>{message || "No data available."}</p>
    </div>
  );
}
export default EmptyState;