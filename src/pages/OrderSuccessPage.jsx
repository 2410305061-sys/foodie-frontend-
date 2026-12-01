import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Package, ArrowRight, Clock, MapPin } from 'lucide-react'

export default function OrderSuccessPage() {
  const { state } = useLocation()
  const order = state?.order

  return (
    <div className="page-enter min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-cream py-16">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="w-24 h-24 bg-green/10 rounded-full flex items-center justify-center mb-6"
      >
        <CheckCircle2 size={48} className="text-green" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h1 className="text-4xl font-bold text-forest mb-2">Order Placed!</h1>
        <p className="text-charcoal/45 max-w-sm mx-auto text-base">
          Your order is confirmed and being prepared. Estimated delivery in 30–45 minutes.
        </p>
      </motion.div>

      {order && (
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-white rounded-4xl border border-forest/8 p-7 max-w-sm w-full mt-8 text-left shadow-card"
        >
          <div className="flex items-center gap-2 mb-5">
            <Package size={18} className="text-green" />
            <span className="font-bold text-forest">Order Confirmation</span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-charcoal/55">
              <span>Order ID</span>
              <span className="font-mono text-xs text-charcoal/40">#{order._id?.slice(-8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between text-charcoal/55">
              <span>Total Amount</span>
              <span className="font-bold text-forest text-base">₹{order.totalAmount}</span>
            </div>
            <div className="flex justify-between text-charcoal/55">
              <span>Payment</span>
              <span className="text-green font-medium">Cash on Delivery</span>
            </div>
            <div className="flex justify-between items-center text-charcoal/55">
              <span>Status</span>
              <span className="badge badge-orange">Placed</span>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-5 p-3 bg-cream rounded-2xl text-xs text-charcoal/50">
            <Clock size={14} className="text-green flex-shrink-0" />
            Estimated delivery: 30–45 minutes
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
        className="flex flex-wrap gap-3 mt-8"
      >
        <Link to="/dashboard" className="btn-primary">Track Order <ArrowRight size={16} /></Link>
        <Link to="/foods"     className="btn-secondary">Order More</Link>
      </motion.div>
    </div>
  )
}
