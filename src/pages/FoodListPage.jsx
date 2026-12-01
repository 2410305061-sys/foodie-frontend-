import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { foodAPI } from '../services/api'
import FoodCard from '../components/FoodCard'
import { FoodCardSkeleton } from '../components/LoadingSpinner'
import { fadeUp, stagger } from '../utils/motion'

const CATEGORIES = ['All', 'Pizza', 'Burger', 'Pasta', 'Sushi', 'Salad', 'Dessert', 'Drinks', 'Chinese', 'Indian', 'Sandwich']

const SORT_OPTIONS = [
  { value: '',           label: 'Newest'         },
  { value: 'popular',   label: 'Most Popular'    },
  { value: 'rating',    label: 'Highest Rated'   },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc',label: 'Price: High → Low' },
]

export default function FoodListPage() {
  const [searchParams] = useSearchParams()
  const [foods,       setFoods]       = useState([])
  const [loading,     setLoading]     = useState(true)
  const [error,       setError]       = useState('')
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '')
  const [filterOpen,  setFilterOpen]  = useState(false)
  const [filters, setFilters] = useState({
    search:   searchParams.get('search')   || '',
    category: searchParams.get('category') || 'All',
    sort:     searchParams.get('sort')     || '',
    minPrice: '', maxPrice: ''
  })

  const fetchFoods = async (f) => {
    setLoading(true); setError('')
    try {
      const params = {}
      if (f.search)   params.search   = f.search
      if (f.category && f.category !== 'All') params.category = f.category
      if (f.minPrice) params.minPrice = f.minPrice
      if (f.maxPrice) params.maxPrice = f.maxPrice
      if (f.sort === 'price-asc')  { params.sort = 'price'; params.order = 'asc'  }
      else if (f.sort === 'price-desc') { params.sort = 'price'; params.order = 'desc' }
      else if (f.sort) params.sort = f.sort
      const res = await foodAPI.getAll(params)
      setFoods(res.data.foods)
    } catch { setError('Failed to load items. Please try again.') }
    finally  { setLoading(false) }
  }

  useEffect(() => { fetchFoods(filters) }, [filters])

  const applySearch = (e) => {
    e.preventDefault()
    setFilters(p => ({ ...p, search: searchInput }))
  }

  const clear = () => { setFilters({ search: '', category: 'All', sort: '', minPrice: '', maxPrice: '' }); setSearchInput('') }
  const hasFilters = filters.search || filters.category !== 'All' || filters.sort || filters.minPrice || filters.maxPrice

  return (
    <div className="page-enter min-h-screen bg-cream">

      {/* ── Page header ── */}
      <div className="bg-forest py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.p variants={fadeUp} custom={0} className="text-xs font-bold tracking-widest uppercase text-green mb-2">Our Menu</motion.p>
            <motion.h1 variants={fadeUp} custom={1} className="text-4xl md:text-5xl font-bold text-white mb-5">
              Discover Delicious Food
            </motion.h1>
            {/* Search bar */}
            <motion.form variants={fadeUp} custom={2} onSubmit={applySearch} className="flex gap-3 max-w-xl">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
                  placeholder="Search for food items…"
                  className="w-full bg-white/10 border border-white/15 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white
                             placeholder-white/35 focus:outline-none focus:border-white/35 focus:bg-white/15 transition-all" />
                {searchInput && (
                  <button type="button" onClick={() => { setSearchInput(''); setFilters(p => ({ ...p, search: '' })) }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                    <X size={16} />
                  </button>
                )}
              </div>
              <button type="submit" className="btn-orange">Search</button>
            </motion.form>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── Category pills ── */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {CATEGORIES.map(cat => (
            <motion.button key={cat} whileTap={{ scale: 0.95 }}
              onClick={() => setFilters(p => ({ ...p, category: cat }))}
              className={`whitespace-nowrap px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 flex-shrink-0 border ${
                filters.category === cat
                  ? 'bg-forest text-white border-forest shadow-sm'
                  : 'bg-white text-charcoal/60 border-forest/10 hover:border-forest/25 hover:text-forest'
              }`}>
              {cat}
            </motion.button>
          ))}
        </div>

        {/* ── Toolbar ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <p className="text-sm text-charcoal/40 font-medium">
            {loading ? 'Loading…' : `${foods.length} items`}
            {filters.category !== 'All' && <span className="text-forest font-semibold"> in {filters.category}</span>}
          </p>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <div className="relative">
              <select value={filters.sort} onChange={e => setFilters(p => ({ ...p, sort: e.target.value }))}
                className="appearance-none bg-white border border-forest/12 text-sm text-charcoal/70 rounded-2xl pl-4 pr-9 py-2.5 cursor-pointer focus:outline-none focus:border-forest/30 font-medium">
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 pointer-events-none" />
            </div>

            {/* Filter toggle */}
            <button onClick={() => setFilterOpen(!filterOpen)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold border transition-all ${
                filterOpen ? 'bg-forest text-white border-forest' : 'bg-white text-charcoal/70 border-forest/12 hover:border-forest/30'
              }`}>
              <SlidersHorizontal size={15} /> Filters
            </button>

            {hasFilters && (
              <button onClick={clear} className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-semibold text-red-500 border border-red-100 hover:bg-red-50 transition-all">
                <X size={14} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* ── Filter drawer ── */}
        <AnimatePresence>
          {filterOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }} className="overflow-hidden mb-7">
              <div className="bg-white rounded-3xl border border-forest/8 p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-2 block">Min Price (₹)</label>
                  <input type="number" placeholder="e.g. 100" value={filters.minPrice}
                    onChange={e => setFilters(p => ({ ...p, minPrice: e.target.value }))}
                    className="input-field py-2.5 text-sm" min="0" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-charcoal/40 uppercase tracking-wide mb-2 block">Max Price (₹)</label>
                  <input type="number" placeholder="e.g. 500" value={filters.maxPrice}
                    onChange={e => setFilters(p => ({ ...p, maxPrice: e.target.value }))}
                    className="input-field py-2.5 text-sm" min="0" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Results ── */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => <FoodCardSkeleton key={i} />)}
          </div>
        ) : error ? (
          <div className="text-center py-24">
            <p className="text-charcoal/40 mb-4">{error}</p>
            <button onClick={() => fetchFoods(filters)} className="btn-primary">Try Again</button>
          </div>
        ) : foods.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="text-6xl mb-5">🔍</div>
            <h3 className="text-xl font-bold text-forest mb-2">Nothing found</h3>
            <p className="text-charcoal/40 mb-7 text-sm">Try adjusting your search or filters</p>
            <button onClick={clear} className="btn-primary">Reset Filters</button>
          </motion.div>
        ) : (
          <motion.div variants={stagger} initial="hidden" animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {foods.map((food, i) => <FoodCard key={food._id} food={food} index={i} />)}
          </motion.div>
        )}
      </div>
    </div>
  )
}
