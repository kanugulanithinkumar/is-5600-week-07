import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../state/CartProvider'
import { BASE_URL } from '../config';

export default function PurchaseForm() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState('');

  const [ buyerEmail, setBuyerEmail ] = React.useState('')

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (pending || !buyerEmail.trim() || cartItems.length === 0) return;

    const products = cartItems.flatMap((item) => Array(item.quantity).fill(item._id));
    setPending(true);
    setError('');

    try {
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ buyerEmail: buyerEmail.trim(), products, status: 'PENDING' }),
      });
      if (!response.ok) throw new Error(`Could not create order (HTTP ${response.status}).`);
      clearCart();
      navigate('/orders');
    } catch (error) {
      setError(error.message);
      setPending(false);
    }
  };

  return (
    <form className="pt4 pb4 pl2 black-80 w-50" onSubmit={handleSubmit}>
      <fieldset className="cf bn ma0 pa0">
        <div className="cf mb2">
          <input className="f6 f5-l input-reset fl black-80 ba b--black-20 bg-white pa3 lh-solid w-100 w-70-l br2-ns br--left-ns" placeholder='Email Address' value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} type="email" required />
          <input className="f6 f5-l button-reset fl pv3 tc bn bg-animate bg-black-70 hover-bg-black white pointer w-100 w-30-l br2-ns br--right-ns" type="submit" disabled={pending} value={pending ? "Purchasing…" : "Purchase"} />
        </div>
        <small id="name-desc" className="f6 black-60 db mb2">Enter your email address to complete purchase</small>
      {error && <p role="alert">{error}</p>}
    </fieldset>
    </form>
  )
}
