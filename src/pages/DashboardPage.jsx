import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, User, Phone, MapPin, Edit3, Save, X, ChevronRight, Clock } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { orderAPI, authAPI } from '../services/api'
import { showToast } from '../components/Toast'
import LoadingSpinner from '../components/LoadingSpinner'
import { Link } from 'react-router-dom'
import { fadeUp } from '../utils/motion'

const STATUS_COLORS = {
  'Placed':           'bg-blue-50  text-blue-600 border-blue-100',
  'Confirmed':        'bg-indigo-50 text-indigo-600 border-indigo-100',
  'Preparing':        'bg-amber-50  text-amber-600 border-amber-100',
  'Out for Delivery': 'bg-orange/8  text-orange   border-orange/15',
  'Delivered':        'bg-green/8   text-green    border-green/15',
  'Cancelled':        'bg-red-50    text-red-500  border-red-100',
}

const TABS = ['Overview', 'Orders', 'Profile']

export default function DashboardPage() {
  const { user, updateUser } = useAuth()
  const [orders,   setOrders]   = useState([])
  const [loading,  setLoading]  = useState(true)
  const [editing,  setEditing]  = useState(false)
  const [saving,   setSaving]   = useState(false)
  const [activeTab,setActiveTab]= useState('Overview')
  const [profile,  setProfile]  = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' })

  useEffect(() => {
    orderAPI.getMyOrders()
      .then(r => setOrders(r.data.orders))
      .catch(() => showToast('Could not load orders', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      const res = await authAPI.updateProfile(profile)
      updateUser(res.data.user)
      setEditing(false)
      showToast('Profile updated!', 'success')
    } catch { showToast('Update failed', 'error') }
    finally  { setSaving(false) }
  }

  const stats = [
    { label: 'Total Orders',   val: orders.length                                     },
    { label: 'Delivered',      val: orders.filter(o=>o.status==='Delivered').length    },
    { label: 'Total Spent',    val: `₹${orders.reduce((a,o)=>a+o.totalAmount,0)}`     },
    { label: 'Active Orders',  val: orders.filter(o=>!['Delivered','Cancelled'].includes(o.status)).length },
  ]

  return (
    <div className="page-enter min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-forest py-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green/20 rounded-full flex items-center justify-center text-2xl font-bold text-white border-2 border-white/20">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{user?.name}</h1>
              <p className="text-white/40 text-sm">{user?.email}</p>
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            {stats.map(s => (
              <div key={s.label} className="bg-white/8 rounded-2xl p-4 text-center border border-white/10">
                <p className="text-xl font-bold text-white">{s.val}</p>
                <p className="text-xs text-white/35 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-forest/8 pb-0">
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-semibold transition-all border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-forest text-forest'
                  : 'border-transparent text-charcoal/40 hover:text-forest'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'Overview' && (
          <div>
            <h2 className="text-lg font-bold text-forest mb-5">Recent Orders</h2>
            {loading ? <LoadingSpinner /> : orders.length === 0 ? (
              <div className="bg-white rounded-4xl p-14 text-center border border-forest/6">
                <Package size={40} className="text-forest/15 mx-auto mb-4" />
                <p className="font-semibold text-forest mb-2">No orders yet</p>
                <p className="text-charcoal/40 text-sm mb-6">Your orders will appear here</p>
                <Link to="/foods" className="btn-primary">Start Ordering</Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.slice(0, 4).map((order, i) => (
                  <motion.div key={order._id} variants={fadeUp} custom={i} initial="hidden" animate="visible"
                    className="bg-white rounded-3xl p-5 border border-forest/6 flex flex-wrap gap-4 justify-between items-start">
                    <div>
                      <p className="font-mono text-xs text-charcoal/35 mb-1">#{order._id.slice(-8).toUpperCase()}</p>
                      <div className="flex flex-wrap gap-1 text-sm text-charcoal/60">
                        {order.items.map((it, j) => (
                          <span key={j}>{it.name}{j < order.items.length-1 ? ',' : ''}</span>
                        ))}
                      </div>
                      <p className="text-xs text-charcoal/35 mt-1 flex items-center gap-1">
                        <Clock size={11} /> {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`badge border text-xs ${STATUS_COLORS[order.status] || 'bg-gray-50 text-gray-500'}`}>
                        {order.status}
                      </span>
                      <span className="font-bold text-forest">₹{order.totalAmount}</span>
                    </div>
                  </motion.div>
                ))}
                {orders.length > 4 && (
                  <button onClick={() => setActiveTab('Orders')}
                    className="flex items-center gap-1.5 text-sm text-forest font-semibold hover:text-green transition-colors">
                    View all {orders.length} orders <ChevronRight size={15} />
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Orders */}
        {activeTab === 'Orders' && (
          <div>
            <h2 className="text-lg font-bold text-forest mb-5">Order History</h2>
            {loading ? <LoadingSpinner /> : orders.length === 0 ? (
              <div className="text-center py-16 text-charcoal/30">No orders found</div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, i) => (
                  <motion.div key={order._id} variants={fadeUp} custom={i} initial="hidden" animate="visible"
                    className="bg-white rounded-3xl p-5 border border-forest/6">
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                      <div>
                        <p className="font-mono text-xs text-charcoal/35 mb-1">#{order._id.slice(-8).toUpperCase()}</p>
                        <p className="text-xs text-charcoal/40 flex items-center gap-1">
                          <Clock size={11} />
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                      <span className={`badge border text-xs ${STATUS_COLORS[order.status] || 'bg-gray-50 text-gray-500'}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-1.5 mb-4 text-sm">
                      {order.items.map((it, j) => (
                        <div key={j} className="flex justify-between text-charcoal/55">
                          <span>{it.name} ×{it.quantity}</span>
                          <span>₹{it.price * it.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center border-t border-forest/5 pt-3">
                      <p className="text-xs text-charcoal/35 flex items-center gap-1">
                        <MapPin size={11} /> {order.deliveryAddress?.city}
                      </p>
                      <p className="font-bold text-forest">₹{order.totalAmount}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Profile */}
        {activeTab === 'Profile' && (
          <div className="max-w-lg">
            <div className="bg-white rounded-4xl p-7 border border-forest/6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-forest">Profile Details</h2>
                {editing ? (
                  <div className="flex gap-2">
                    <button onClick={handleSave} disabled={saving}
                      className="flex items-center gap-1.5 text-sm text-green font-semibold hover:text-forest">
                      <Save size={14} /> {saving ? 'Saving…' : 'Save'}
                    </button>
                    <button onClick={() => setEditing(false)} className="text-charcoal/30 hover:text-charcoal">
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setEditing(true)}
                    className="flex items-center gap-1.5 text-sm text-forest font-semibold hover:text-green">
                    <Edit3 size={14} /> Edit
                  </button>
                )}
              </div>

              {editing ? (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Name</label>
                    <input value={profile.name} onChange={e => setProfile(p=>({...p,name:e.target.value}))}
                      className="input-field text-sm" placeholder="Full name" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Phone</label>
                    <input value={profile.phone} onChange={e => setProfile(p=>({...p,phone:e.target.value}))}
                      className="input-field text-sm" placeholder="Phone number" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Default Address</label>
                    <textarea value={profile.address} onChange={e => setProfile(p=>({...p,address:e.target.value}))}
                      className="input-field text-sm resize-none" rows={2} placeholder="Your delivery address" />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-sm">
                  {[
                    { icon: User,   label: 'Name',    val: user?.name    },
                    { icon: Mail,   label: 'Email',   val: user?.email   },
                    { icon: Phone,  label: 'Phone',   val: user?.phone   || 'Not set' },
                    { icon: MapPin, label: 'Address', val: user?.address || 'Not set' },
                  ].map(({ icon: Icon, label, val }) => (
                    <div key={label} className="flex gap-3 p-3 bg-cream rounded-2xl">
                      <div className="w-8 h-8 bg-green/8 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon size={14} className="text-green" />
                      </div>
                      <div>
                        <p className="text-xs text-charcoal/35 font-medium">{label}</p>
                        <p className="text-charcoal/80 mt-0.5">{val}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Mail({ size, className }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
}
