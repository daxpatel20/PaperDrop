import React, { useState } from 'react';

const Checkout = ({ items, onClose }) => {
  const [form, setForm] = useState({
    name: '',
    address: '',
    city: '',
    card: '',
    expiry: '',
    cvv: ''
  });

  const [success, setSuccess] = useState(false);

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handlePay = () => {
    if (!form.name || !form.address || form.card.length < 16) {
      alert('Please fill all fields correctly');
      return;
    }

    setSuccess(true);

    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)', zIndex: 2000
      }} />

      {/* Modal */}
      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: '#fff',
        padding: 24,
        borderRadius: 20,
        width: 400,
        maxWidth: '95%',
        zIndex: 2001
      }}>
        {success ? (
          <div style={{ textAlign: 'center' }}>
            <h2>✅ Payment Successful</h2>
          </div>
        ) : (
          <>
            <h2>Checkout</h2>

            {/* Shipping */}
            <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
            <input placeholder="Address" onChange={e => setForm({...form, address: e.target.value})} />
            <input placeholder="City" onChange={e => setForm({...form, city: e.target.value})} />

            {/* Card */}
            <div style={{
              background: '#2e7d32',
              color: '#fff',
              padding: 12,
              borderRadius: 10,
              margin: '10px 0'
            }}>
              💳 {form.card || 'XXXX XXXX XXXX XXXX'}
            </div>

            <input placeholder="Card Number" maxLength={16} onChange={e => setForm({...form, card: e.target.value})} />
            <input placeholder="Expiry" onChange={e => setForm({...form, expiry: e.target.value})} />
            <input placeholder="CVV" maxLength={3} onChange={e => setForm({...form, cvv: e.target.value})} />

            {/* Total */}
            <h3>Total: ${total.toFixed(2)}</h3>

            <button onClick={handlePay} style={{
              width: '100%',
              padding: 12,
              background: '#2e7d32',
              color: '#fff',
              border: 'none',
              borderRadius: 20
            }}>
              Pay Now
            </button>
          </>
        )}
      </div>
    </>
  );
};

export default Checkout;
