import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingCart, User, Search, Menu, X, ChevronDown,
  LogOut, LayoutDashboard, Leaf, Package
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const NAV_LINKS = [
  { label: 'Home',        path: '/'       },
  { label: 'Explore',     path: '/foods'  },
  { label: 'Restaurants', path: '/foods?category=Indian' },
  { label: 'Offers',      path: '/foods?sort=popular'    },
]

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)
  const [userOpen,     setUserOpen]     = useState(false)
  const [searchOpen,   setSearchOpen]   = useState(false)
  const [searchQuery,  setSearchQuery]  = useState('')
  const { user, logout }  = useAuth()
  const { cartCount }     = useCart()
  const location          = useLocation()
  const navigate          = useNavigate()
  const userRef           = useRef()
  const searchRef         = useRef()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false)
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/foods?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const handleLogout = () => { logout(); setUserOpen(false); navigate('/') }
  const isActive = (path) => location.pathname === path.split('?')[0]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-xl shadow-[0_1px_0_rgba(23,61,50,0.08)] py-3'
            : 'bg-cream/80 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
              <div className="w-9 h-9 bg-forest rounded-xl flex items-center justify-center group-hover:bg-green transition-colors duration-200">
                <Leaf size={18} className="text-white" />
              </div>
              <div className="leading-none">
                <span className="text-lg font-bold tracking-tight text-forest block">FOODIEHUB</span>
                <span className="text-[9px] tracking-widest text-green/70 font-medium uppercase">Good Food. Great Moments.</span>
              </div>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive(link.path)
                      ? 'text-forest bg-forest/8'
                      : 'text-charcoal/70 hover:text-forest hover:bg-forest/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">

              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2.5 rounded-xl text-charcoal/60 hover:text-forest hover:bg-forest/8 transition-all duration-150"
                >
                  <Search size={19} />
                </button>
                <AnimatePresence>
                  {searchOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-float border border-forest/8 p-3 z-50"
                    >
                      <form onSubmit={handleSearch} className="flex gap-2">
                        <input
                          autoFocus
                          type="text"
                          value={searchQuery}
                          onChange={e => setSearchQuery(e.target.value)}
                          placeholder="Search pizzas, burgers..."
                          className="input-field text-sm py-2.5 flex-1"
                        />
                        <button type="submit" className="btn-primary py-2.5 px-4 text-sm">Go</button>
                      </form>
                      <div className="flex flex-wrap gap-1.5 mt-2.5">
                        {['Pizza', 'Burger', 'Sushi', 'Indian'].map(s => (
                          <button key={s} onClick={() => { navigate(`/foods?category=${s}`); setSearchOpen(false) }}
                            className="text-xs px-3 py-1 rounded-full bg-cream text-forest/70 hover:bg-forest/8 hover:text-forest transition-colors font-medium">
                            {s}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cart */}
              <Link to="/cart" className="relative p-2.5 rounded-xl text-charcoal/60 hover:text-forest hover:bg-forest/8 transition-all duration-150">
                <ShoppingCart size={19} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 bg-orange text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1"
                    >
                      {cartCount > 9 ? '9+' : cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              {/* Auth */}
              {user ? (
                <div ref={userRef} className="relative">
                  <button
                    onClick={() => setUserOpen(!userOpen)}
                    className="flex items-center gap-2 bg-forest/8 hover:bg-forest/14 px-3.5 py-2 rounded-xl transition-all duration-150"
                  >
                    <div className="w-6 h-6 bg-forest rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-forest hidden sm:block max-w-24 truncate">{user.name.split(' ')[0]}</span>
                    <ChevronDown size={14} className={`text-forest/60 transition-transform duration-200 ${userOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {userOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-float border border-forest/8 py-2 z-50 overflow-hidden"
                      >
                        <div className="px-4 py-2.5 border-b border-forest/5">
                          <p className="text-sm font-semibold text-forest truncate">{user.name}</p>
                          <p className="text-xs text-charcoal/40 truncate">{user.email}</p>
                        </div>
                        {user.role === 'admin' ? (
                          <Link to="/admin" onClick={() => setUserOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/70 hover:bg-cream hover:text-forest transition-colors">
                            <LayoutDashboard size={15} /> Admin Panel
                          </Link>
                        ) : (
                          <>
                            <Link to="/dashboard" onClick={() => setUserOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/70 hover:bg-cream hover:text-forest transition-colors">
                              <User size={15} /> My Profile
                            </Link>
                            <Link to="/dashboard" onClick={() => setUserOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-charcoal/70 hover:bg-cream hover:text-forest transition-colors">
                              <Package size={15} /> My Orders
                            </Link>
                          </>
                        )}
                        <div className="border-t border-forest/5 mt-1 pt-1">
                          <button onClick={handleLogout} className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                            <LogOut size={15} /> Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link to="/login"    className="btn-ghost text-sm">Sign In</Link>
                  <Link to="/register" className="btn-primary text-sm py-2.5 px-5">Get Started</Link>
                </div>
              )}

              {/* Mobile burger */}
              <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2.5 rounded-xl hover:bg-forest/8 transition-colors">
                {mobileOpen ? <X size={20} className="text-forest" /> : <Menu size={20} className="text-forest" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-full w-72 bg-white z-50 lg:hidden shadow-float"
            >
              <div className="flex items-center justify-between p-5 border-b border-forest/8">
                <span className="font-bold text-forest">FOODIEHUB</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-cream rounded-xl">
                  <X size={18} className="text-forest" />
                </button>
              </div>
              <div className="p-4 space-y-1">
                {NAV_LINKS.map(link => (
                  <Link key={link.label} to={link.path} onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-charcoal/70 hover:bg-cream hover:text-forest transition-all">
                    {link.label}
                  </Link>
                ))}
              </div>
              {!user && (
                <div className="p-4 border-t border-forest/8 space-y-2">
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary w-full">Get Started</Link>
                  <Link to="/login"    onClick={() => setMobileOpen(false)} className="btn-secondary w-full">Sign In</Link>
                </div>
              )}
              {user && (
                <div className="p-4 border-t border-forest/8">
                  <p className="text-sm font-semibold text-forest mb-3">{user.name}</p>
                  <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-500 font-medium">
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-[68px]" />
    </>
  )
}
