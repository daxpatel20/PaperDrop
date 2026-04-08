import {QRCodeSVG} from "qrcode.react";

const PaymentSection = ({ total, upiUrl, onPay }) => {
  return (

    
    <div style={{
      marginTop: 20,
      padding: 24,
      borderRadius: 20,
      background: "linear-gradient(135deg,#e8f5e9,#f1f8e9)",
      boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
      textAlign: "center"
    }}>


      {/* Title */}
      <h2 style={{
        fontWeight: 800,
        color: "#1b5e20",
        marginBottom: 10
      }}>
        Secure Payment 🌿
      </h2>

      <p style={{
        fontSize: "0.9rem",
        color: "#4e6e4e",
        marginBottom: 20
      }}>
        Pay instantly using UPI apps like Google Pay or PhonePe
      </p>

      {/* QR Code */}
      <div style={{
        background: "#fff",
        padding: 16,
        borderRadius: 16,
        display: "inline-block",
        boxShadow: "0 6px 20px rgba(0,0,0,0.06)"
      }}>
        <QRCodeSVG value={upiUrl} size={180} />
      </div>

      <p style={{
        fontSize: "0.8rem",
        marginTop: 10,
        color: "#777"
      }}>
        Scan QR to pay
      </p>

      {/* Divider */}
      <div style={{
        margin: "20px 0",
        display: "flex",
        alignItems: "center",
        gap: 10
      }}>
        <div style={{ flex: 1, height: 1, background: "#c8e6c9" }} />
        <span style={{ fontSize: "0.8rem", color: "#888" }}>OR</span>
        <div style={{ flex: 1, height: 1, background: "#c8e6c9" }} />
      </div>

      {/* Pay Button */}
      <button
        onClick={onPay}
        style={{
          width: "100%",
          padding: 14,
          borderRadius: 30,
          border: "none",
          fontWeight: 700,
          fontSize: "1rem",
          cursor: "pointer",
          background: "linear-gradient(135deg,#2e7d32,#43a047)",
          color: "#fff",
          boxShadow: "0 8px 20px rgba(46,125,50,0.3)",
          transition: "all 0.2s"
        }}
        onMouseOver={e => e.target.style.transform = "scale(1.03)"}
        onMouseOut={e => e.target.style.transform = "scale(1)"}
      >
        🚀 Pay ₹{total}
      </button>

      {/* UPI Apps */}
      <div style={{
        marginTop: 18,
        fontSize: "0.8rem",
        color: "#666"
      }}>
        Supports: Google Pay • PhonePe • Paytm
      </div>

    </div>
  );
};

export default PaymentSection;