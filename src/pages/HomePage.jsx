import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Search, ArrowRight, Star, Clock, Truck,
  ShieldCheck, Leaf, Zap, ChevronRight, Quote
} from 'lucide-react'
import { foodAPI } from '../services/api'
import FoodCard from '../components/FoodCard'
import { FoodCardSkeleton } from '../components/LoadingSpinner'
import { fadeUp, stagger } from '../utils/motion'

/* ─── Data ─────────────────────────────────────────────────────────────────── */
const CATEGORIES = [
  { name: 'Pizza',     emoji: '🍕', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&q=80', count: '24 items'   },
  { name: 'Burgers',   emoji: '🍔', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80', count: '18 items'   },
  { name: 'Indian',    emoji: '🍛', img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&q=80', count: '32 items'   },
  { name: 'Chinese',   emoji: '🥡', img: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=300&q=80', count: '15 items'   },
  { name: 'Desserts',  emoji: '🍰', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&q=80', count: '20 items'   },
  { name: 'Healthy',   emoji: '🥗', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80', count: '11 items'   },
  { name: 'Beverages', emoji: '🥤', img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300&q=80', count: '16 items'   },
  { name: 'Pasta',     emoji: '🍝', img: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=300&q=80', count: '12 items'   },
]

const RESTAURANTS = [
  { name: 'The Green Garden',  cuisine: 'Indian • Healthy',  rating: 4.8, time: '25–35 min', fee: 'Free Delivery',  offer: '20% OFF', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80' },
  { name: 'Bella Napoli',      cuisine: 'Italian • Pizza',   rating: 4.7, time: '30–40 min', fee: '₹30 Delivery',  offer: 'Buy 1 Get 1', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80' },
  { name: 'Dragon Palace',     cuisine: 'Chinese • Asian',   rating: 4.5, time: '20–30 min', fee: 'Free Delivery',  offer: '15% OFF', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80' },
  { name: 'Burger Republic',   cuisine: 'American • Burgers',rating: 4.6, time: '15–25 min', fee: '₹20 Delivery',  offer: 'Free Drink', img: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&q=80' },
]

const TESTIMONIALS = [
  { name: 'Priya Sharma',   city: 'Bangalore', rating: 5, text: 'FoodieHub transformed how I order food. The quality is consistently excellent and delivery is always on time. The app is beautifully designed too!', avatar: 'https://i.pravatar.cc/80?img=47' },
  { name: 'Rahul Verma',    city: 'Mumbai',    rating: 5, text: 'I\'ve tried every food app out there, and FoodieHub genuinely stands apart. The restaurant selection is incredible and the UI makes ordering a joy.', avatar: 'https://i.pravatar.cc/80?img=68' },
  { name: 'Anjali Singh',   city: 'Delhi',     rating: 5, text: 'Three months in and I order through FoodieHub almost every day. The variety, the speed, the experience — nothing else comes close in my city.', avatar: 'https://i.pravatar.cc/80?img=49' },
]

/* ─── Section wrapper with scroll-triggered reveal ───────────────────────── */
function Section({ children, className = '' }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

/* ─── Component ─────────────────────────────────────────────────────────────── */
export default function HomePage() {
  const [searchQuery,  setSearchQuery]  = useState('')
  const [popularFoods, setPopularFoods] = useState([])
  const [loading,      setLoading]      = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    foodAPI.getAll({ sort: 'popular' })
      .then(r => setPopularFoods(r.data.foods.slice(0, 6)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) navigate(`/foods?search=${encodeURIComponent(searchQuery.trim())}`)
  }

  return (
    <div className="page-enter">

      {/* ════════════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-[88vh] bg-cream overflow-hidden flex items-center">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'radial-gradient(circle, #173D32 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        {/* Large decorative circle */}
        <div className="absolute -right-32 -top-32 w-[600px] h-[600px] bg-forest/4 rounded-full" />
        <div className="absolute -right-16 -bottom-16 w-72 h-72 bg-green/5 rounded-full" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left */}
          <div>
            <motion.div variants={fadeUp} custom={0} initial="hidden" animate="visible">
              <span className="inline-flex items-center gap-2 bg-green/10 text-green text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full border border-green/15 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
                Fresh Food, Delivered
              </span>
            </motion.div>

            <motion.h1 variants={fadeUp} custom={1} initial="hidden" animate="visible"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-forest leading-[1.05] tracking-tight">
              Cravings<br />
              Deserve<br />
              <span className="relative inline-block">
                <span className="text-gradient">Something</span>
                {/* Underline decoration */}
                <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" preserveAspectRatio="none">
                  <path d="M0 5 Q50 0 100 3 Q150 6 200 2" stroke="#E87945" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
              {' '}Special.
            </motion.h1>

            <motion.p variants={fadeUp} custom={2} initial="hidden" animate="visible"
              className="mt-7 text-charcoal/55 text-lg leading-relaxed max-w-md">
              Discover delicious meals from your favourite restaurants and get them delivered fresh to your doorstep.
            </motion.p>

            {/* Search bar */}
            <motion.form variants={fadeUp} custom={3} initial="hidden" animate="visible"
              onSubmit={handleSearch} className="mt-9 flex gap-3 max-w-md">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for food or cuisine…"
                  className="w-full bg-white border border-forest/12 rounded-2xl pl-11 pr-4 py-4 text-sm text-charcoal
                             placeholder-charcoal/35 focus:outline-none focus:ring-2 focus:ring-forest/20 focus:border-forest/30
                             shadow-sm transition-all duration-200"
                />
              </div>
              <button type="submit" className="btn-primary px-6">Search</button>
            </motion.form>

            {/* Quick tags */}
            <motion.div variants={fadeUp} custom={4} initial="hidden" animate="visible" className="flex flex-wrap gap-2 mt-5">
              {['🍕 Pizza', '🍔 Burger', '🍛 Indian', '🍱 Sushi'].map(tag => (
                <button key={tag}
                  onClick={() => navigate(`/foods?category=${tag.split(' ')[1]}`)}
                  className="text-xs text-charcoal/50 hover:text-forest hover:bg-forest/5 border border-forest/10 hover:border-forest/20 px-3.5 py-1.5 rounded-full transition-all duration-150 font-medium">
                  {tag}
                </button>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div variants={fadeUp} custom={5} initial="hidden" animate="visible" className="flex flex-wrap gap-3 mt-8">
              <Link to="/foods"    className="btn-primary">Explore Menu <ArrowRight size={16} /></Link>
              <Link to="/foods"    className="btn-secondary">Discover Restaurants</Link>
            </motion.div>

            {/* Stat strip */}
            <motion.div variants={fadeUp} custom={6} initial="hidden" animate="visible"
              className="flex gap-8 mt-10 pt-8 border-t border-forest/8">
              {[['500+', 'Restaurants'], ['50K+', 'Happy Orders'], ['4.9', 'App Rating']].map(([val, lbl]) => (
                <div key={lbl}>
                  <p className="text-2xl font-bold text-forest">{val}</p>
                  <p className="text-xs text-charcoal/40 mt-0.5">{lbl}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — editorial photo collage */}
          <div className="hidden lg:block relative h-[560px]">
            {/* Main large image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute right-0 top-0 w-80 h-80 rounded-[2.5rem] overflow-hidden shadow-float"
            >
              <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=85" alt="food" className="w-full h-full object-cover" />
            </motion.div>

            {/* Second image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="absolute left-0 bottom-16 w-56 h-56 rounded-[2rem] overflow-hidden shadow-float"
            >
              <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=85" alt="food" className="w-full h-full object-cover" />
            </motion.div>

            {/* Third image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute right-16 bottom-0 w-44 h-44 rounded-[1.75rem] overflow-hidden shadow-card"
            >
              <img src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80" alt="food" className="w-full h-full object-cover" />
            </motion.div>

            {/* Floating rating card */}
            <motion.div
              animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute left-24 top-16 bg-white rounded-2xl shadow-float px-4 py-3 flex items-center gap-3 z-10"
            >
              <div className="w-9 h-9 bg-gold/15 rounded-xl flex items-center justify-center">
                <Star size={16} className="text-gold fill-gold" />
              </div>
              <div>
                <p className="text-xs text-charcoal/40 font-medium">Rating</p>
                <p className="text-sm font-bold text-charcoal">4.9 / 5.0</p>
              </div>
            </motion.div>

            {/* Floating delivery card */}
            <motion.div
              animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute right-4 top-52 bg-white rounded-2xl shadow-float px-4 py-3 flex items-center gap-3 z-10"
            >
              <div className="w-9 h-9 bg-green/10 rounded-xl flex items-center justify-center">
                <Truck size={16} className="text-green" />
              </div>
              <div>
                <p className="text-xs text-charcoal/40 font-medium">Delivery</p>
                <p className="text-sm font-bold text-charcoal">30 min avg</p>
              </div>
            </motion.div>

            {/* Green circle decoration */}
            <div className="absolute right-56 top-56 w-20 h-20 rounded-full bg-green/8 border-2 border-green/15" />
            <div className="absolute left-36 bottom-6 w-10 h-10 rounded-full bg-orange/10 border border-orange/20" />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          CATEGORIES
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} custom={0} className="flex items-end justify-between mb-10">
              <div>
                <p className="section-label">Categories</p>
                <h2 className="section-title">What Are You <br className="sm:hidden" />Craving?</h2>
              </div>
              <Link to="/foods" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-green hover:text-forest transition-colors">
                View all <ChevronRight size={16} />
              </Link>
            </motion.div>

            <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {CATEGORIES.map((cat, i) => (
                <motion.div key={cat.name} variants={fadeUp} custom={i}>
                  <Link to={`/foods?category=${cat.name === 'Burgers' ? 'Burger' : cat.name === 'Beverages' ? 'Drinks' : cat.name === 'Desserts' ? 'Dessert' : cat.name}`}
                    className="group flex flex-col items-center gap-2 p-3 rounded-2xl border border-forest/8 bg-cream/50 hover:bg-white hover:border-forest/20 hover:shadow-card transition-all duration-200 cursor-pointer">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden border border-forest/8">
                      <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <p className="text-[11px] font-semibold text-charcoal/70 group-hover:text-forest text-center">{cat.name}</p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          POPULAR RESTAURANTS
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} custom={0} className="flex items-end justify-between mb-10">
              <div>
                <p className="section-label">Top Picks</p>
                <h2 className="section-title">Popular<br className="sm:hidden" /> Restaurants</h2>
              </div>
              <Link to="/foods" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-green hover:text-forest transition-colors">
                View all <ChevronRight size={16} />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {RESTAURANTS.map((r, i) => (
                <motion.div key={r.name} variants={fadeUp} custom={i + 1}>
                  <Link to="/foods" className="card block group">
                    <div className="relative overflow-hidden h-44">
                      <img src={r.img} alt={r.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80' }} />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 badge bg-orange text-white text-[10px]">{r.offer}</span>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-lg">
                          <Star size={11} className="text-gold fill-gold" />
                          <span className="text-xs font-bold text-charcoal">{r.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-lg">
                          <Clock size={11} className="text-charcoal/60" />
                          <span className="text-[10px] font-medium text-charcoal">{r.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-charcoal text-sm">{r.name}</h3>
                      <p className="text-xs text-charcoal/40 mt-0.5">{r.cuisine}</p>
                      <p className="text-xs text-green font-medium mt-1.5">{r.fee}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TRENDING DISHES (live from API)
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label">Most Ordered</p>
              <h2 className="section-title">Trending<br className="sm:hidden" /> Dishes</h2>
            </div>
            <Link to="/foods?sort=popular" className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-green hover:text-forest transition-colors">
              View all <ChevronRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <FoodCardSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularFoods.map((food, i) => <FoodCard key={food._id} food={food} index={i} />)}
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SPECIAL OFFERS
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-10 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Large offer */}
              <motion.div variants={fadeUp} custom={0}
                className="relative overflow-hidden rounded-4xl bg-forest p-9 flex flex-col justify-between min-h-[220px]">
                <div className="absolute -right-10 -bottom-10 w-56 h-56 bg-green/20 rounded-full" />
                <div className="absolute right-10 top-6 w-20 h-20 bg-white/5 rounded-full" />
                <div className="relative">
                  <span className="badge bg-orange/20 text-orange text-xs mb-4">Limited Time</span>
                  <h3 className="text-3xl font-bold text-white leading-tight">20% Off<br />First Order</h3>
                  <p className="text-white/50 text-sm mt-2">Use code <span className="text-gold font-mono font-bold">WELCOME20</span></p>
                </div>
                <Link to="/register" className="btn-orange self-start mt-6 relative z-10">Claim Offer <ArrowRight size={15} /></Link>
              </motion.div>

              {/* Right column — two smaller */}
              <div className="flex flex-col gap-5">
                <motion.div variants={fadeUp} custom={1}
                  className="relative overflow-hidden rounded-3xl bg-green/10 border border-green/15 p-6 flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=200&q=80" alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="badge badge-green text-xs mb-1">Free Delivery</span>
                    <h3 className="font-bold text-forest">On orders above ₹299</h3>
                    <p className="text-xs text-charcoal/45 mt-0.5">Every day, all restaurants</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} custom={2}
                  className="relative overflow-hidden rounded-3xl bg-orange/8 border border-orange/15 p-6 flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&q=80" alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="badge badge-orange text-xs mb-1">New Users</span>
                    <h3 className="font-bold text-charcoal">₹50 Cashback</h3>
                    <p className="text-xs text-charcoal/45 mt-0.5">On your second order</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          WHY CHOOSE US
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} custom={0} className="text-center mb-14">
              <p className="section-label">Our Promise</p>
              <h2 className="section-title">Why Choose FoodieHub?</h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Leaf,         title: 'Fresh Ingredients',    desc: 'Every dish is prepared fresh with premium quality ingredients sourced from trusted suppliers.',          color: 'bg-green/8   text-green'  },
                { icon: Zap,          title: 'Lightning Delivery',   desc: 'Our delivery network ensures your food arrives hot and on time, every single order.',                    color: 'bg-orange/8  text-orange'  },
                { icon: ShieldCheck,  title: 'Trusted Restaurants',  desc: 'We partner only with restaurants that meet our strict quality and hygiene standards.',                   color: 'bg-forest/8  text-forest'  },
                { icon: Star,         title: '5-Star Experience',    desc: 'From browsing to delivery, every step is designed to delight you.',                                      color: 'bg-gold/10   text-[#9E7230]'},
              ].map((item, i) => (
                <motion.div key={item.title} variants={fadeUp} custom={i + 1}
                  className="p-6 rounded-3xl border border-forest/6 bg-cream/50 hover:bg-white hover:shadow-card transition-all duration-300">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${item.color}`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-semibold text-charcoal mb-2">{item.title}</h3>
                  <p className="text-sm text-charcoal/45 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-forest overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} custom={0} className="text-center mb-14">
              <p className="text-xs font-bold tracking-widest uppercase text-green mb-3">Testimonials</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">What Our Customers Say</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <motion.div key={t.name} variants={fadeUp} custom={i + 1}
                  className="bg-white/5 border border-white/10 rounded-3xl p-7 hover:bg-white/8 transition-all duration-200">
                  <Quote size={28} className="text-green mb-4" />
                  <p className="text-white/70 text-sm leading-relaxed mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white/15" />
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-white/35">{t.city}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {[...Array(t.rating)].map((_, j) => <Star key={j} size={12} className="text-gold fill-gold" />)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          CTA BOTTOM BANNER
      ════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Section>
            <motion.div variants={fadeUp} custom={0}
              className="relative overflow-hidden rounded-4xl bg-white border border-forest/8 shadow-card p-10 md:p-16 text-center">
              <div className="absolute -left-10 -top-10 w-40 h-40 bg-green/5 rounded-full" />
              <div className="absolute -right-10 -bottom-10 w-56 h-56 bg-orange/5 rounded-full" />
              <div className="relative">
                <p className="section-label">Ready to Order?</p>
                <h2 className="text-4xl md:text-5xl font-bold text-forest mt-2 mb-5 leading-tight">
                  Good food tastes even better<br className="hidden md:block" /> with a little extra.
                </h2>
                <p className="text-charcoal/45 max-w-md mx-auto mb-8">
                  Sign up today and get exclusive access to member-only deals, priority delivery, and more.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link to="/register" className="btn-primary">Start Ordering <ArrowRight size={16} /></Link>
                  <Link to="/foods"    className="btn-secondary">Browse Menu</Link>
                </div>
              </div>
            </motion.div>
          </Section>
        </div>
      </section>
    </div>
  )
}
