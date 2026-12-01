import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Phone, Eye, EyeOff, Leaf, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { showToast } from '../components/Toast'
import { fadeUp } from '../utils/motion'

export default function RegisterPage() {
  const [form, setForm]       = useState({ name: '', email: '', password: '', phone: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors]   = useState({})

  const { register } = useAuth()
  const navigate     = useNavigate()

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name     = 'Name is required'
    if (!form.email.trim())       e.email    = 'Email is required'
    if (form.password.length < 6) e.password = 'At least 6 characters'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleChange = field => e => {
    setForm(p => ({ ...p, [field]: e.target.value }))
    if (errors[field]) setErrors(p => ({ ...p, [field]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await register(form.name, form.email, form.password, form.phone)
      showToast('Welcome to FoodieHub! 🎉', 'success')
      navigate('/')
    } catch (err) {
      showToast(err.response?.data?.message || 'Registration failed', 'error')
    } finally { setLoading(false) }
  }

  const fields = [
    { name: 'name',     label: 'Full Name',       type: 'text',     icon: User,  placeholder: 'Your full name'      },
    { name: 'email',    label: 'Email Address',   type: 'email',    icon: Mail,  placeholder: 'you@example.com'     },
    { name: 'phone',    label: 'Phone (optional)',type: 'tel',      icon: Phone, placeholder: '+91 XXXXX XXXXX'     },
  ]

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Decorative left */}
      <div className="hidden lg:flex lg:w-5/12 bg-forest relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-green/20 rounded-full" />
        <div className="relative z-10 text-center">
          <div className="flex items-center gap-2.5 justify-center mb-8">
            <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center">
              <Leaf size={24} className="text-white" />
            </div>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Join FoodieHub</h2>
          <p className="text-white/50 text-sm max-w-xs mx-auto">
            Get access to exclusive deals, track your orders, and discover amazing restaurants near you.
          </p>
          <div className="grid grid-cols-2 gap-3 mt-10">
            {[
              ['500+', 'Restaurants'],
              ['30 min', 'Avg Delivery'],
              ['4.9★', 'App Rating'],
              ['50K+', 'Happy Users'],
            ].map(([v, l]) => (
              <div key={l} className="bg-white/8 rounded-2xl p-4 text-center">
                <p className="text-xl font-bold text-white">{v}</p>
                <p className="text-xs text-white/40 mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center px-6 py-10">
        <motion.div className="w-full max-w-md">

          <motion.div variants={fadeUp} custom={0} initial="hidden" animate="visible" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-forest rounded-xl flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-forest">FOODIEHUB</span>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} initial="hidden" animate="visible">
            <h1 className="text-3xl font-bold text-forest mb-1">Create account</h1>
            <p className="text-charcoal/40 text-sm mb-8">Start your food journey today</p>
          </motion.div>

          <motion.form variants={fadeUp} custom={2} initial="hidden" animate="visible" onSubmit={handleSubmit} className="space-y-5">
            {fields.map(f => (
              <div key={f.name}>
                <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">{f.label}</label>
                <div className="relative">
                  <f.icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" />
                  <input type={f.type} value={form[f.name]} onChange={handleChange(f.name)}
                    placeholder={f.placeholder} className="input-field pl-10" />
                </div>
                {errors[f.name] && <p className="text-red-400 text-xs mt-1">{errors[f.name]}</p>}
              </div>
            ))}

            {/* Password */}
            <div>
              <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" />
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={handleChange('password')}
                  placeholder="Min. 6 characters" className="input-field pl-10 pr-11" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/30 hover:text-charcoal/60">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
              className="btn-primary w-full py-4 text-base disabled:opacity-70">
              {loading
                ? <span className="flex items-center gap-2 justify-center"><span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />Creating…</span>
                : <>Create Account <ArrowRight size={18} /></>}
            </motion.button>
          </motion.form>

          <p className="text-center text-sm text-charcoal/40 mt-7">
            Already have an account?{' '}
            <Link to="/login" className="text-forest font-semibold hover:text-green transition-colors">Sign in →</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
