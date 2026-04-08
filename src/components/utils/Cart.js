import { useState } from "react";
import PaymentSection from "./PaymentSection";

const Cart = ({ items, onClose, onUpdate, onRemove, onClearCart }) => {
  const [status, setStatus] = useState("idle");
  const [showPayment, setShowPayment] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePay = () => {
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");

      setTimeout(() => {
        setShowPayment(false);
        setStatus("idle");
        onClearCart();
        onClose();
      }, 2000);
    }, 2000);
  };

  const qtyBtn = {
    width: 28,
    height: 28,
    borderRadius: 6,
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
          zIndex: 1000,
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          width: 380,
          height: "100vh",
          background: "#fff",
          zIndex: 1001,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
          <h2>Your Cart</h2>

          {items.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: "2rem" }}>{item.emoji}</div>

                <div style={{ flex: 1 }}>
                  <h4>{item.name}</h4>
                  <p>₹{item.price}</p>

                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      style={qtyBtn}
                      onClick={() =>
                        onUpdate(item.id, item.qty - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.qty}</span>
                    <button
                      style={qtyBtn}
                      onClick={() =>
                        onUpdate(item.id, item.qty + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <button onClick={() => onRemove(item.id)}>
                  ❌
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !showPayment && (
          <div style={{ padding: 20 }}>
            <h3>Total: ₹{total.toFixed(2)}</h3>
            <button onClick={() => setShowPayment(true)}>
              Checkout
            </button>
          </div>
        )}

        {/* Payment */}
        {showPayment && (
          <PaymentSection
            total={total}
            onPay={handlePay}
            status={status}
          />
        )}
      </div>

      {/* Success */}
      {status === "success" && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#00000088",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div style={{ background: "#fff", padding: 30 }}>
            <h2>🎉 Order Successful</h2>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;