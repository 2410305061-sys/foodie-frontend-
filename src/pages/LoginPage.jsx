import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Eye, EyeOff, Leaf, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { showToast } from '../components/Toast'
import { fadeUp } from '../utils/motion'

export default function LoginPage() {
  const [form,     setForm]     = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [errors,   setErrors]   = useState({})

  const { login } = useAuth()
  const navigate  = useNavigate()
  const [searchParams] = useSearchParams()
  const redirect = searchParams.get('redirect') || '/'

  const validate = () => {
    const e = {}
    if (!form.email.trim())    e.email    = 'Email is required'
    if (!form.password.trim()) e.password = 'Password is required'
    setErrors(e); return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      showToast(`Welcome back, ${user.name.split(' ')[0]}! 👋`, 'success')
      navigate(user.role === 'admin' ? '/admin' : redirect)
    } catch (err) {
      showToast(err.response?.data?.message || 'Invalid credentials', 'error')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-5/12 bg-forest relative overflow-hidden items-end p-12">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-green/20 rounded-full" />
        <div className="absolute top-40 -left-10 w-40 h-40 bg-orange/10 rounded-full" />

        <div className="relative z-10">
          <div className="flex items-center gap-2.5 mb-8">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
              <Leaf size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">FOODIEHUB</span>
          </div>
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Good Food.<br />Great Moments.
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            Sign in to discover hundreds of restaurants, track your orders, and enjoy exclusive member deals.
          </p>
          {/* Food images */}
          <div className="flex gap-3 mt-8">
            {[
              'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80',
              'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80',
              'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&q=80',
            ].map((src, i) => (
              <div key={i} className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/15">
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-10">
        <motion.div variants={{ hidden: {}, visible: {} }} initial="hidden" animate="visible"
          className="w-full max-w-md">

          <motion.div variants={fadeUp} custom={0} className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-forest rounded-xl flex items-center justify-center">
              <Leaf size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-forest">FOODIEHUB</span>
          </motion.div>

          <motion.div variants={fadeUp} custom={1}>
            <h1 className="text-3xl font-bold text-forest mb-1">Welcome back</h1>
            <p className="text-charcoal/40 text-sm mb-8">Sign in to your account to continue</p>
          </motion.div>

          <motion.form variants={fadeUp} custom={2} onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" />
                <input type="email" value={form.email}
                  onChange={e => { setForm(p=>({...p,email:e.target.value})); setErrors(p=>({...p,email:''})) }}
                  placeholder="you@example.com" className="input-field pl-10" />
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" />
                <input type={showPass ? 'text' : 'password'} value={form.password}
                  onChange={e => { setForm(p=>({...p,password:e.target.value})); setErrors(p=>({...p,password:''})) }}
                  placeholder="Your password" className="input-field pl-10 pr-11" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/30 hover:text-charcoal/60 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
            </div>

            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
              className="btn-primary w-full py-4 text-base disabled:opacity-70">
              {loading
                ? <span className="flex items-center gap-2 justify-center"><span className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />Signing in…</span>
                : <>Sign In <ArrowRight size={18} /></>}
            </motion.button>
          </motion.form>

          {/* Demo creds */}
          <motion.div variants={fadeUp} custom={3} className="mt-6 p-4 bg-forest/4 rounded-2xl border border-forest/8">
            <p className="text-xs font-bold text-forest/60 uppercase tracking-wide mb-2">Demo credentials</p>
            <p className="text-xs text-charcoal/50">Admin: <code className="text-forest font-mono">admin@foodiehub.com</code> / <code className="text-forest font-mono">admin123</code></p>
          </motion.div>

          <motion.p variants={fadeUp} custom={4} className="text-center text-sm text-charcoal/40 mt-7">
            New here?{' '}
            <Link to="/register" className="text-forest font-semibold hover:text-green transition-colors">Create an account →</Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}
