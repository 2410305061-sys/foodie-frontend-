import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, User, Phone, Building2, Hash, ShieldCheck, ChevronRight } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orderAPI } from '../services/api'
import { showToast } from '../components/Toast'

const STEPS = ['Delivery', 'Payment', 'Review']

export default function CheckoutPage() {
  const { cartItems, subtotal, deliveryCharge, total, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [step,    setStep]    = useState(0)
  const [loading, setLoading] = useState(false)
  const [errors,  setErrors]  = useState({})

  const [form, setForm] = useState({
    name: user?.name || '', phone: user?.phone || '',
    address: user?.address || '', city: '', pincode: ''
  })

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Required'
    if (!form.phone.trim())   e.phone   = 'Required'
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim())    e.city    = 'Required'
    if (!form.pincode.trim()) e.pincode = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(p => ({ ...p, [e.target.name]: '' }))
  }

  const handleNext = () => {
    if (step === 0 && !validate()) return
    setStep(s => Math.min(s + 1, 2))
  }

  const handlePlaceOrder = async () => {
    setLoading(true)
    try {
      const res = await orderAPI.place({
        items: cartItems.map(i => ({ food: i._id, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
        deliveryAddress: form,
        paymentMethod: 'Cash on Delivery'
      })
      clearCart()
      showToast('Order placed successfully! 🎉', 'success')
      navigate('/order-success', { state: { order: res.data.order } })
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to place order', 'error')
    } finally { setLoading(false) }
  }

  return (
    <div className="page-enter min-h-screen bg-cream py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-forest">Checkout</h1>
          <p className="text-charcoal/40 text-sm mt-1">Almost there! Just a few more details.</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                i === step ? 'bg-forest text-white' : i < step ? 'bg-green/15 text-green' : 'bg-white text-charcoal/35 border border-forest/8'
              }`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                  i < step ? 'bg-green text-white' : i === step ? 'bg-white/20 text-white' : 'bg-forest/8 text-charcoal/30'
                }`}>{i + 1}</span>
                {s}
              </div>
              {i < STEPS.length - 1 && <ChevronRight size={14} className="text-charcoal/20" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left form */}
          <div className="lg:col-span-3 space-y-5">

            {/* Step 0: Delivery */}
            {step === 0 && (
              <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-4xl p-7 border border-forest/6">
                <h2 className="font-bold text-forest text-lg mb-6 flex items-center gap-2">
                  <MapPin size={18} className="text-green" /> Delivery Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'name',    label: 'Full Name',       icon: User,      placeholder: 'Your full name'    },
                    { name: 'phone',   label: 'Phone Number',    icon: Phone,     placeholder: '+91 XXXXX XXXXX'   },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">{f.label}</label>
                      <div className="relative">
                        <f.icon size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" />
                        <input name={f.name} value={form[f.name]} onChange={handleChange}
                          placeholder={f.placeholder} className="input-field pl-10 text-sm py-3" />
                      </div>
                      {errors[f.name] && <p className="text-red-400 text-xs mt-1">{errors[f.name]}</p>}
                    </div>
                  ))}

                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Street Address</label>
                    <div className="relative">
                      <MapPin size={15} className="absolute left-4 top-4 text-charcoal/30" />
                      <textarea name="address" value={form.address} onChange={handleChange}
                        placeholder="Flat no., building name, street…" className="input-field pl-10 text-sm py-3 resize-none" rows={2} />
                    </div>
                    {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                  </div>

                  {[
                    { name: 'city',    label: 'City',    icon: Building2, placeholder: 'Your city'   },
                    { name: 'pincode', label: 'Pincode', icon: Hash,      placeholder: '6-digit PIN' },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">{f.label}</label>
                      <div className="relative">
                        <f.icon size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" />
                        <input name={f.name} value={form[f.name]} onChange={handleChange}
                          placeholder={f.placeholder} className="input-field pl-10 text-sm py-3" />
                      </div>
                      {errors[f.name] && <p className="text-red-400 text-xs mt-1">{errors[f.name]}</p>}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-4xl p-7 border border-forest/6">
                <h2 className="font-bold text-forest text-lg mb-6">Payment Method</h2>
                <label className="flex items-center gap-4 p-5 border-2 border-forest rounded-3xl cursor-pointer bg-forest/3">
                  <input type="radio" name="payment" defaultChecked className="accent-forest w-4 h-4" />
                  <div className="flex-1">
                    <p className="font-semibold text-forest">Cash on Delivery</p>
                    <p className="text-xs text-charcoal/40 mt-0.5">Pay when your order arrives at the door</p>
                  </div>
                  <ShieldCheck size={20} className="text-green" />
                </label>

                <div className="mt-4 p-4 bg-green/6 rounded-2xl text-xs text-green font-medium flex items-center gap-2">
                  <ShieldCheck size={14} /> Your payment details are always secure with FoodieHub
                </div>
              </motion.div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-4xl p-7 border border-forest/6">
                <h2 className="font-bold text-forest text-lg mb-6">Review Your Order</h2>
                <div className="space-y-3 mb-6">
                  {cartItems.map(item => (
                    <div key={item._id} className="flex gap-3 items-center">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                        onError={e => { e.target.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80' }} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-charcoal">{item.name}</p>
                        <p className="text-xs text-charcoal/40">×{item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold text-forest">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-cream rounded-2xl p-4 text-sm space-y-1.5 text-charcoal/60">
                  <p className="font-semibold text-charcoal mb-2">Delivering to:</p>
                  <p>{form.name} · {form.phone}</p>
                  <p>{form.address}, {form.city} - {form.pincode}</p>
                  <p className="text-xs text-green font-medium mt-1">Cash on Delivery</p>
                </div>
              </motion.div>
            )}

            {/* Navigation buttons */}
            <div className="flex gap-3">
              {step > 0 && (
                <button onClick={() => setStep(s => s - 1)} className="btn-secondary flex-1 py-4">Back</button>
              )}
              {step < 2 ? (
                <button onClick={handleNext} className="btn-primary flex-1 py-4">
                  Continue <ChevronRight size={16} />
                </button>
              ) : (
                <motion.button whileTap={{ scale: 0.97 }}
                  onClick={handlePlaceOrder} disabled={loading}
                  className="btn-primary flex-1 py-4 text-base disabled:opacity-70">
                  {loading ? <span className="flex items-center gap-2 justify-center"><span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />Placing…</span>
                           : `Place Order · ₹${total}`}
                </motion.button>
              )}
            </div>
          </div>

          {/* Right: order summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-4xl border border-forest/6 p-6 sticky top-24">
              <h3 className="font-bold text-forest mb-5">Summary</h3>
              <div className="space-y-3 max-h-52 overflow-y-auto pr-1 mb-5">
                {cartItems.map(item => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span className="text-charcoal/60 truncate mr-3">{item.name} ×{item.quantity}</span>
                    <span className="font-medium text-charcoal flex-shrink-0">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-forest/6 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-charcoal/55"><span>Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between text-charcoal/55"><span>Delivery</span><span>₹{deliveryCharge}</span></div>
              </div>
              <div className="flex justify-between font-bold text-lg text-forest mt-4 pt-4 border-t border-forest/6">
                <span>Total</span><span>₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
