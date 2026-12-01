import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Truck } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CartPage() {
  const { cartItems, removeItem, increaseQty, decreaseQty, subtotal, deliveryCharge, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  if (cartItems.length === 0) {
    return (
      <div className="page-enter min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-cream">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}>
          <div className="w-24 h-24 bg-forest/6 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-forest/30" />
          </div>
          <h2 className="text-2xl font-bold text-forest mb-2">Your cart is empty</h2>
          <p className="text-charcoal/40 mb-8 text-sm">Add some delicious food to get started</p>
          <Link to="/foods" className="btn-primary">Browse Menu <ArrowRight size={16} /></Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="page-enter min-h-screen bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-forest">Your Cart</h1>
            <p className="text-charcoal/40 text-sm mt-1">{cartItems.reduce((a,i)=>a+i.quantity,0)} items in your cart</p>
          </div>
          <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors">
            Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            <AnimatePresence>
              {cartItems.map(item => (
                <motion.div key={item._id}
                  initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="card-flat border border-forest/6 flex gap-4 p-4 bg-white"
                >
                  {/* Image */}
                  <Link to={`/foods/${item._id}`} className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={e => { e.target.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80' }} />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/foods/${item._id}`}>
                      <h3 className="font-semibold text-charcoal text-sm hover:text-forest transition-colors truncate">{item.name}</h3>
                    </Link>
                    <p className="text-xs text-charcoal/40 mt-0.5">{item.category}</p>
                    <p className="text-base font-bold text-forest mt-2">₹{item.price}</p>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button onClick={() => removeItem(item._id)}
                      className="text-charcoal/25 hover:text-red-400 transition-colors p-1">
                      <Trash2 size={15} />
                    </button>
                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center bg-cream border border-forest/10 rounded-xl overflow-hidden">
                        <button onClick={() => decreaseQty(item._id)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-forest/8 transition-colors">
                          <Minus size={13} className="text-charcoal/50" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-charcoal">{item.quantity}</span>
                        <button onClick={() => increaseQty(item._id)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-forest/8 transition-colors">
                          <Plus size={13} className="text-charcoal/50" />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-charcoal/50">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Add more */}
            <Link to="/foods"
              className="flex items-center justify-center gap-2 py-4 rounded-3xl border-2 border-dashed border-forest/15 text-forest/40 hover:border-forest/30 hover:text-forest transition-all text-sm font-medium">
              <Plus size={16} /> Add more items
            </Link>
          </div>

          {/* Summary panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-4xl border border-forest/8 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-forest mb-6">Order Summary</h2>

              {/* Coupon */}
              <div className="flex gap-2 mb-6">
                <div className="flex-1 relative">
                  <Tag size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-charcoal/30" />
                  <input type="text" placeholder="Coupon code"
                    className="input-field pl-9 py-2.5 text-sm" />
                </div>
                <button className="btn-secondary py-2.5 px-4 text-sm">Apply</button>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 text-sm pb-5 border-b border-forest/6">
                <div className="flex justify-between text-charcoal/55">
                  <span>Subtotal ({cartItems.reduce((a,i)=>a+i.quantity,0)} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-charcoal/55">
                  <span className="flex items-center gap-1.5"><Truck size={13} /> Delivery</span>
                  <span className={deliveryCharge === 0 ? 'text-green font-medium' : ''}>
                    {deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between text-charcoal/55">
                  <span>Taxes & fees</span>
                  <span>₹{Math.round(subtotal * 0.05)}</span>
                </div>
              </div>

              <div className="flex justify-between font-bold text-lg text-forest mt-5 mb-6">
                <span>Total</span>
                <span>₹{total + Math.round(subtotal * 0.05)}</span>
              </div>

              <div className="bg-green/8 rounded-2xl p-3 text-xs text-green font-medium text-center mb-5">
                🎉 You're saving ₹{Math.round(subtotal * 0.2)} on this order
              </div>

              <motion.button whileTap={{ scale: 0.98 }}
                onClick={() => navigate(user ? '/checkout' : '/login?redirect=/checkout')}
                className="btn-primary w-full py-4 text-base">
                Checkout <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
