import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, Utensils, ShoppingBag, TrendingUp,
  Plus, Edit2, Trash2, X, Save, ChevronDown, Package
} from 'lucide-react'
import { foodAPI, orderAPI, adminAPI } from '../services/api'
import { showToast } from '../components/Toast'
import LoadingSpinner from '../components/LoadingSpinner'
import { fadeUp, stagger } from '../utils/motion'

const CATEGORIES = ['Pizza', 'Burger', 'Pasta', 'Sushi', 'Salad', 'Dessert', 'Drinks', 'Chinese', 'Indian', 'Sandwich']
const ORDER_STATUSES = ['Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled']
const EMPTY = { name: '', description: '', price: '', image: '', category: 'Pizza', rating: '4.5', preparationTime: '20', available: true }

const STATUS_COLORS = {
  'Placed':'bg-blue-50 text-blue-600','Confirmed':'bg-indigo-50 text-indigo-600',
  'Preparing':'bg-amber-50 text-amber-700','Out for Delivery':'bg-orange/8 text-orange',
  'Delivered':'bg-green/8 text-green','Cancelled':'bg-red-50 text-red-500',
}

export default function AdminDashboard() {
  const [tab,     setTab]     = useState('dashboard')
  const [stats,   setStats]   = useState(null)
  const [foods,   setFoods]   = useState([])
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [modal,   setModal]   = useState(false)
  const [editId,  setEditId]  = useState(null)
  const [form,    setForm]    = useState(EMPTY)
  const [saving,  setSaving]  = useState(false)

  useEffect(() => { fetchAll() }, [])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [s, f, o] = await Promise.all([adminAPI.getDashboard(), foodAPI.getAll({}), orderAPI.getAll()])
      setStats(s.data.stats); setFoods(f.data.foods); setOrders(o.data.orders)
    } catch { showToast('Failed to load data', 'error') }
    finally  { setLoading(false) }
  }

  const openAdd = () => { setForm(EMPTY); setEditId(null); setModal(true) }
  const openEdit = (food) => {
    setForm({ ...food, price: String(food.price), rating: String(food.rating), preparationTime: String(food.preparationTime) })
    setEditId(food._id); setModal(true)
  }

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true)
    try {
      if (editId) await foodAPI.update(editId, form)
      else        await foodAPI.create(form)
      showToast(editId ? 'Updated!' : 'Created!', 'success')
      setModal(false); fetchAll()
    } catch (err) { showToast(err.response?.data?.message || 'Error', 'error') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return
    try { await foodAPI.delete(id); setFoods(p => p.filter(f => f._id !== id)); showToast('Deleted', 'success') }
    catch { showToast('Delete failed', 'error') }
  }

  const handleStatus = async (id, status) => {
    try { await orderAPI.updateStatus(id, status); setOrders(p => p.map(o => o._id === id ? { ...o, status } : o)); showToast('Updated', 'success') }
    catch { showToast('Failed', 'error') }
  }

  const StatCard = ({ title, value, icon: Icon, color, sub }) => (
    <div className="bg-white rounded-3xl p-6 border border-forest/6">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${color}`}>
          <Icon size={19} />
        </div>
      </div>
      <p className="text-3xl font-extrabold text-forest">{value}</p>
      <p className="text-sm text-charcoal/40 mt-1">{title}</p>
      {sub && <p className="text-xs text-green font-medium mt-1">{sub}</p>}
    </div>
  )

  return (
    <div className="page-enter min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-forest py-8 px-4">
        <div className="max-w-7xl mx-auto sm:px-2 lg:px-4">
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          <p className="text-white/40 text-sm mt-0.5">Manage your food business</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab bar */}
        <div className="flex gap-2 mb-8">
          {['dashboard', 'foods', 'orders'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-semibold capitalize transition-all ${
                tab === t ? 'bg-forest text-white shadow-sm' : 'bg-white text-charcoal/50 border border-forest/8 hover:text-forest'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {loading ? <LoadingSpinner message="Loading admin data…" /> : (
          <>
            {/* ── Dashboard ── */}
            {tab === 'dashboard' && stats && (
              <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <motion.div variants={fadeUp} custom={0}><StatCard title="Total Customers" value={stats.totalUsers}  icon={Users}       color="bg-blue-50 text-blue-500"    /></motion.div>
                  <motion.div variants={fadeUp} custom={1}><StatCard title="Food Items"      value={stats.totalFoods}  icon={Utensils}    color="bg-orange/8 text-orange"     /></motion.div>
                  <motion.div variants={fadeUp} custom={2}><StatCard title="Total Orders"    value={stats.totalOrders} icon={ShoppingBag} color="bg-green/8 text-green"       /></motion.div>
                  <motion.div variants={fadeUp} custom={3}><StatCard title="Revenue"         value={`₹${stats.revenue.toLocaleString('en-IN')}`} icon={TrendingUp} color="bg-gold/10 text-[#9E7230]" sub="Delivered orders" /></motion.div>
                </div>

                {/* Status cards */}
                <motion.div variants={fadeUp} custom={4} className="bg-white rounded-3xl p-6 border border-forest/6">
                  <h2 className="font-bold text-forest mb-4">Order Status Overview</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {Object.entries(stats.statusCounts).map(([status, count]) => (
                      <div key={status} className={`rounded-2xl p-4 text-center ${STATUS_COLORS[status] || 'bg-gray-50 text-gray-500'} bg-opacity-50`}>
                        <p className="text-2xl font-bold">{count}</p>
                        <p className="text-xs mt-1 opacity-70">{status}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Recent orders table */}
                <motion.div variants={fadeUp} custom={5} className="bg-white rounded-3xl p-6 border border-forest/6 overflow-hidden">
                  <h2 className="font-bold text-forest mb-5">Recent Orders</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left border-b border-forest/6">
                          {['Order ID', 'Customer', 'Items', 'Amount', 'Status'].map(h => (
                            <th key={h} className="pb-3 pr-6 text-xs font-semibold text-charcoal/35 uppercase tracking-wide">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 6).map(o => (
                          <tr key={o._id} className="border-b border-forest/4 hover:bg-cream/50 transition-colors">
                            <td className="py-4 pr-6 font-mono text-xs text-charcoal/40">#{o._id.slice(-6).toUpperCase()}</td>
                            <td className="py-4 pr-6 font-medium text-charcoal/70">{o.user?.name || 'N/A'}</td>
                            <td className="py-4 pr-6 text-charcoal/50 text-xs">{o.items.map(i=>i.name).join(', ').substring(0,30)}…</td>
                            <td className="py-4 pr-6 font-bold text-forest">₹{o.totalAmount}</td>
                            <td className="py-4"><span className={`badge border text-xs ${STATUS_COLORS[o.status] || ''}`}>{o.status}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* ── Foods ── */}
            {tab === 'foods' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <p className="text-charcoal/40 text-sm">{foods.length} items in menu</p>
                  <button onClick={openAdd} className="btn-primary text-sm py-2.5 px-5">
                    <Plus size={15} /> Add Item
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {foods.map((food, i) => (
                    <motion.div key={food._id} variants={fadeUp} custom={i} initial="hidden" animate="visible"
                      className="bg-white rounded-3xl overflow-hidden border border-forest/6 group">
                      <div className="relative h-40 overflow-hidden">
                        <img src={food.image} alt={food.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                          onError={e => { e.target.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80' }} />
                        <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openEdit(food)} className="bg-white p-1.5 rounded-xl shadow-sm hover:bg-blue-50"><Edit2 size={13} className="text-blue-500" /></button>
                          <button onClick={() => handleDelete(food._id, food.name)} className="bg-white p-1.5 rounded-xl shadow-sm hover:bg-red-50"><Trash2 size={13} className="text-red-400" /></button>
                        </div>
                        <span className="absolute top-2 left-2 badge badge-green text-[10px] bg-white/90">{food.category}</span>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-charcoal text-sm truncate">{food.name}</h3>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-forest">₹{food.price}</span>
                          <span className={`badge border text-[10px] ${food.available ? 'badge-green border-green/15' : 'badge-red border-red-100'}`}>
                            {food.available ? 'Available' : 'Hidden'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Orders ── */}
            {tab === 'orders' && (
              <div className="space-y-4">
                <p className="text-charcoal/40 text-sm mb-6">{orders.length} total orders</p>
                {orders.map((order, i) => (
                  <motion.div key={order._id} variants={fadeUp} custom={i} initial="hidden" animate="visible"
                    className="bg-white rounded-3xl p-5 border border-forest/6">
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                      <div>
                        <p className="font-mono text-xs text-charcoal/35">#{order._id.slice(-8).toUpperCase()}</p>
                        <p className="font-semibold text-charcoal mt-0.5">{order.user?.name || 'N/A'}</p>
                        <p className="text-xs text-charcoal/40">{order.user?.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-forest">₹{order.totalAmount}</p>
                        <p className="text-xs text-charcoal/35">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                      </div>
                    </div>
                    <div className="text-xs text-charcoal/45 mb-3 flex flex-wrap gap-1">
                      {order.items.map((it, j) => (
                        <span key={j} className="bg-cream px-2 py-0.5 rounded-lg">{it.name} ×{it.quantity}</span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 items-center justify-between">
                      <p className="text-xs text-charcoal/35">📍 {order.deliveryAddress?.address}, {order.deliveryAddress?.city}</p>
                      <div className="flex items-center gap-2">
                        <span className={`badge border text-xs ${STATUS_COLORS[order.status] || ''}`}>{order.status}</span>
                        <div className="relative">
                          <select value={order.status} onChange={e => handleStatus(order._id, e.target.value)}
                            className="text-xs bg-cream border border-forest/10 rounded-xl pl-3 pr-7 py-1.5 cursor-pointer focus:outline-none focus:border-forest/25 appearance-none font-medium text-charcoal/70">
                            {ORDER_STATUSES.map(s => <option key={s}>{s}</option>)}
                          </select>
                          <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-charcoal/30 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Food Modal ── */}
      <AnimatePresence>
        {modal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm z-50"
              onClick={() => setModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 bg-white rounded-4xl p-7 z-50 max-w-lg mx-auto max-h-[90vh] overflow-y-auto shadow-float"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-forest">{editId ? 'Edit Food Item' : 'Add New Item'}</h3>
                <button onClick={() => setModal(false)} className="p-2 hover:bg-cream rounded-xl text-charcoal/40"><X size={18} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-4">
                <input value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} placeholder="Food name *" className="input-field text-sm" required />
                <textarea value={form.description} onChange={e => setForm(p=>({...p,description:e.target.value}))} placeholder="Description *" className="input-field text-sm resize-none" rows={2} required />
                <div className="grid grid-cols-2 gap-3">
                  <input type="number" value={form.price} onChange={e => setForm(p=>({...p,price:e.target.value}))} placeholder="Price ₹ *" className="input-field text-sm" required min="0" />
                  <div className="relative">
                    <select value={form.category} onChange={e => setForm(p=>({...p,category:e.target.value}))} className="input-field text-sm cursor-pointer appearance-none pr-8">
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-charcoal/30 pointer-events-none" />
                  </div>
                  <input type="number" value={form.rating} onChange={e => setForm(p=>({...p,rating:e.target.value}))} placeholder="Rating (0–5)" className="input-field text-sm" min="0" max="5" step="0.1" />
                  <input type="number" value={form.preparationTime} onChange={e => setForm(p=>({...p,preparationTime:e.target.value}))} placeholder="Prep (mins)" className="input-field text-sm" min="1" />
                </div>
                <input value={form.image} onChange={e => setForm(p=>({...p,image:e.target.value}))} placeholder="Image URL (Unsplash)" className="input-field text-sm" />
                <label className="flex items-center gap-2.5 text-sm text-charcoal/60 cursor-pointer">
                  <input type="checkbox" checked={form.available} onChange={e => setForm(p=>({...p,available:e.target.checked}))} className="accent-forest w-4 h-4" />
                  Show on menu (available)
                </label>
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={saving} className="btn-primary flex-1 py-3.5 disabled:opacity-70">
                    {saving ? <span className="flex items-center gap-2 justify-center"><span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />Saving…</span>
                            : <><Save size={15} /> {editId ? 'Update' : 'Create'}</>}
                  </button>
                  <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1 py-3.5">Cancel</button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
