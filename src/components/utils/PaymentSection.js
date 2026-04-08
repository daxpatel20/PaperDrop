const PaymentSection = ({ total, onPay, status }) => {
  return (
    <div style={{ padding: 20 }}>
      <h3>Pay ₹{total}</h3>

      <button
        onClick={onPay}
        disabled={status === "loading"}
        style={{
          background: "#2e7d32",
          color: "#fff",
          padding: 12,
          border: "none",
          borderRadius: 20,
          cursor: "pointer",
        }}
      >
        {status === "loading" ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default PaymentSection;