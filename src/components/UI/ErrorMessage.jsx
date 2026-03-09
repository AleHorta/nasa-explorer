function ErrorMessage({ message }) {
  return (
    <div style={{ padding: "12px", backgroundColor: "#ffe6e6", color: "#cc0000", borderRadius: "6px", margin: "10px 0" }}>
      {message}
    </div>
  );
}
export default ErrorMessage;