import { useState } from "react";
import PaymentSection from "./PaymentSection";

const Cart = ({ items, onClose, onUpdate, onRemove }) => {
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [showPayment, setShowPayment] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;
    setShowPayment(true); // show payment UI
  };

  const handlePay = () => {
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");

      setTimeout(() => {
        setShowPayment(false);
        setStatus("idle");
        onClose(); // close cart after payment
      }, 2000);
    }, 2000);
  };

  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
        zIndex: 1000, backdropFilter: 'blur(3px)'
      }} />

      {/* Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, width: 380, maxWidth: '95vw',
        height: '100vh', background: '#fff', zIndex: 1001,
        boxShadow: '-8px 0 40px rgba(0,0,0,0.15)',
        display: 'flex', flexDirection: 'column'
      }}>
        {/* Cart items... (same as your code) */}

        {/* Footer */}
        {items.length > 0 && !showPayment && (
          <div style={{ padding: '20px 24px', borderTop: '2px solid #e8f5e9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#888' }}>Subtotal</span>
              <span style={{ fontWeight: 700 }}>${total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 18 }}>
              <span style={{ color: '#888' }}>Shipping</span>
              <span style={{ color: '#2e7d32', fontWeight: 600 }}>FREE 🌿</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 22, fontSize: '1.15rem', fontWeight: 800 }}>
              <span>Total</span>
              <span style={{ color: '#2e7d32' }}>${total.toFixed(2)}</span>
            </div>

            <button onClick={handleCheckout} style={{
              width: '100%',
              background: '#2e7d32',
              color: '#fff',
              border: 'none',
              padding: 14,
              borderRadius: 30,
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer'
            }}>
              Checkout →
            </button>
          </div>
        )}

        {/* Payment Section */}
        {showPayment && (
          <div style={{ padding: 20 }}>
            <PaymentSection
              total={total.toFixed(2)}
              upiUrl={`upi://pay?pa=example@upi&pn=EcoShop&am=${total.toFixed(2)}`}
              onPay={handlePay}
            />
          </div>
        )}

      </div>

      {/* Success Animation */}
      {status === "success" && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            background: '#fff',
            padding: '40px 50px',
            borderRadius: 20,
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>🎉</div>
            <h2 style={{ color: '#2e7d32' }}>Order Successful!</h2>
            <p>Thank you for your purchase</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;