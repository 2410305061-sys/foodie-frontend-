// CartContext.jsx — Global cart state using useReducer
// Cart is persisted in localStorage so items survive page refreshes

import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext()

// Load cart from localStorage (returns [] if nothing saved yet)
const loadCart = () => {
  try {
    const saved = localStorage.getItem('foodiehub_cart')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

// Pure reducer function — receives current state and an action, returns new state
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find(i => i._id === action.payload._id)
      if (existing) {
        // Item already in cart — just increase quantity
        return state.map(i =>
          i._id === action.payload._id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      // New item — add with quantity 1
      return [...state, { ...action.payload, quantity: 1 }]
    }

    case 'REMOVE_ITEM':
      return state.filter(i => i._id !== action.payload)

    case 'INCREASE_QTY':
      return state.map(i =>
        i._id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
      )

    case 'DECREASE_QTY':
      return state.map(i =>
        i._id === action.payload
          ? { ...i, quantity: Math.max(1, i.quantity - 1) }
          : i
      )

    case 'CLEAR_CART':
      return []

    default:
      return state
  }
}

export const CartProvider = ({ children }) => {
  const [cartItems, dispatch] = useReducer(cartReducer, [], loadCart)

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('foodiehub_cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart    = (item)  => dispatch({ type: 'ADD_ITEM',     payload: item })
  const removeItem   = (id)    => dispatch({ type: 'REMOVE_ITEM',  payload: id })
  const increaseQty  = (id)    => dispatch({ type: 'INCREASE_QTY', payload: id })
  const decreaseQty  = (id)    => dispatch({ type: 'DECREASE_QTY', payload: id })
  const clearCart    = ()      => dispatch({ type: 'CLEAR_CART' })

  // Computed values
  const cartCount    = cartItems.reduce((acc, i) => acc + i.quantity, 0)
  const subtotal     = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0)
  const deliveryCharge = cartItems.length > 0 ? 40 : 0
  const total        = subtotal + deliveryCharge

  return (
    <CartContext.Provider value={{
      cartItems, cartCount, subtotal, deliveryCharge, total,
      addToCart, removeItem, increaseQty, decreaseQty, clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
