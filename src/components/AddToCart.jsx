import React from 'react'
import { useCart } from '../state/CartProvider'

export default function AddToCart({ product }) {
  const { addToCart } = useCart()

  return (
    <button
      type="button"
      className="f6 dim br3 ba bw1 ph3 pv2 mb2 black pointer"
      onClick={() => addToCart(product)}
    >
      Add to Cart
    </button>
  )
}
