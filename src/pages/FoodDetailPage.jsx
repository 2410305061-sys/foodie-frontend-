import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Clock, Minus, Plus, ShoppingCart, ArrowLeft, Leaf, ChefHat, Flame } from 'lucide-react'
import { foodAPI } from '../services/api'
import { useCart } from '../context/CartContext'
import { showToast } from '../components/Toast'
import LoadingSpinner from '../components/LoadingSpinner'
import FoodCard from '../components/FoodCard'
import { fadeUp } from '../utils/motion'

const INGREDIENTS = {
  Pizza:    ['Mozzarella', 'Tomato Sauce', 'Basil', 'Olive Oil', 'Crust'],
  Burger:   ['Beef Patty', 'Brioche Bun', 'Lettuce', 'Tomato', 'Special Sauce'],
  Pasta:    ['Pasta', 'Cream', 'Parmesan', 'Herbs', 'Olive Oil'],
  Sushi:    ['Sushi Rice', 'Nori', 'Fresh Fish', 'Wasabi', 'Soy Sauce'],
  Indian:   ['Spices', 'Onion', 'Tomato', 'Cream', 'Herbs'],
  Chinese:  ['Noodles', 'Soy Sauce', 'Ginger', 'Garlic', 'Vegetables'],
  Salad:    ['Romaine', 'Cherry Tomato', 'Croutons', 'Parmesan', 'Dressing'],
  Dessert:  ['Flour', 'Chocolate', 'Butter', 'Eggs', 'Sugar'],
  Drinks:   ['Natural Fruit', 'Yogurt', 'Sugar', 'Ice'],
  Sandwich: ['Bread', 'Chicken', 'Lettuce', 'Mayo', 'Cheese'],
}

export default function FoodDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, cartItems, increaseQty, decreaseQty } = useCart()

  const [food,         setFood]     = useState(null)
  const [related,      setRelated]  = useState([])
  const [loading,      setLoading]  = useState(true)
  const [quantity,     setQuantity] = useState(1)
  const [imgLoaded,    setImgLoaded]= useState(false)

  const cartItem = cartItems.find(i => i._id === id)
  const isVeg    = parseInt(id?.slice(-1), 16) % 2 === 0

  useEffect(() => {
    window.scrollTo(0, 0)
    const fetchData = async () => {
      setLoading(true)
      try {
        const res = await foodAPI.getById(id)
        setFood(res.data.food)
        // Fetch related items in same category
        const rel = await foodAPI.getAll({ category: res.data.food.category })
        setRelated(rel.data.foods.filter(f => f._id !== id).slice(0, 3))
      } catch {
        showToast('Food item not found', 'error')
        navigate('/foods')
      } finally { setLoading(false) }
    }
    fetchData()
  }, [id])

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) addToCart(food)
    showToast(`${food.name} added to cart!`, 'cart')
  }

  if (loading) return <LoadingSpinner message="Loading dish details…" />
  if (!food) return null

  const ingredients = INGREDIENTS[food.category] || INGREDIENTS.Pizza

  return (
    <div className="page-enter bg-cream min-h-screen">
      {/* Back nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium text-charcoal/40 hover:text-forest transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Menu
        </button>
      </div>

      {/* Main detail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* ── Left: Image ── */}
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
            <div className="relative rounded-4xl overflow-hidden bg-white shadow-float aspect-square max-h-[500px]">
              {!imgLoaded && <div className="absolute inset-0 skeleton" />}
              <img
                src={food.image}
                alt={food.name}
                onLoad={() => setImgLoaded(true)}
                onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&q=85'; setImgLoaded(true) }}
                className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              />
              {/* Veg badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm">
                <span className={isVeg ? 'veg-dot' : 'nonveg-dot'} />
                <span className="text-xs font-semibold text-charcoal/70">{isVeg ? 'Pure Veg' : 'Non-Veg'}</span>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Info ── */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.15 }}>
            {/* Category */}
            <span className="badge badge-green mb-3">{food.category}</span>

            {/* Name */}
            <h1 className="text-4xl font-bold text-forest leading-tight mb-3">{food.name}</h1>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="flex items-center gap-1.5 bg-gold/10 text-[#9E7230] px-3 py-1.5 rounded-xl">
                <Star size={14} className="fill-gold text-gold" />
                <span className="text-sm font-bold">{food.rating?.toFixed(1)}</span>
                <span className="text-xs">(247 reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-charcoal/50">
                <Clock size={14} className="text-green" />
                <span>{food.preparationTime} min</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-charcoal/50">
                <Flame size={14} className="text-orange" />
                <span>320 kcal</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-charcoal/50">
                <Leaf size={14} className="text-green" />
                <span>Fresh Made</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-charcoal/55 text-base leading-relaxed mb-7">{food.description}</p>

            {/* Ingredients */}
            <div className="mb-7">
              <p className="text-xs font-bold tracking-widest uppercase text-charcoal/30 mb-3">Ingredients</p>
              <div className="flex flex-wrap gap-2">
                {ingredients.map(ing => (
                  <span key={ing} className="bg-white border border-forest/8 text-charcoal/60 text-xs font-medium px-3 py-1.5 rounded-xl">{ing}</span>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-7">
              <span className="text-5xl font-extrabold text-forest">₹{food.price}</span>
              <span className="text-sm text-charcoal/35 line-through">₹{Math.round(food.price * 1.2)}</span>
              <span className="badge badge-green text-xs">Save ₹{Math.round(food.price * 0.2)}</span>
            </div>

            {/* Qty + Add */}
            {!cartItem ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-white border border-forest/12 rounded-2xl overflow-hidden shadow-sm">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-12 h-12 flex items-center justify-center hover:bg-cream transition-colors text-charcoal/50 hover:text-forest">
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold text-charcoal text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)}
                    className="w-12 h-12 flex items-center justify-center hover:bg-cream transition-colors text-charcoal/50 hover:text-forest">
                    <Plus size={16} />
                  </button>
                </div>
                <motion.button whileTap={{ scale: 0.96 }} onClick={handleAdd}
                  className="btn-primary flex-1 py-3.5 text-base">
                  <Plus size={18} /> Add to Cart · ₹{food.price * quantity}
                </motion.button>
              </div>
            ) : (
              <div>
                <div className="flex items-center bg-white border border-forest/12 rounded-2xl overflow-hidden shadow-sm w-fit mb-4">
                  <button onClick={() => decreaseQty(cartItem._id)}
                    className="w-12 h-12 flex items-center justify-center bg-forest/5 hover:bg-forest/10 transition-colors">
                    <Minus size={16} className="text-forest" />
                  </button>
                  <span className="w-12 text-center font-bold text-forest text-lg">{cartItem.quantity}</span>
                  <button onClick={() => increaseQty(cartItem._id)}
                    className="w-12 h-12 flex items-center justify-center bg-forest/5 hover:bg-forest/10 transition-colors">
                    <Plus size={16} className="text-forest" />
                  </button>
                </div>
                <Link to="/cart" className="btn-primary flex items-center gap-2">
                  <ShoppingCart size={18} /> Go to Cart · ₹{food.price * cartItem.quantity}
                </Link>
              </div>
            )}

            {/* Trust row */}
            <div className="grid grid-cols-3 gap-3 mt-8 pt-7 border-t border-forest/6">
              {[
                { icon: ChefHat, label: 'Freshly Prepared'   },
                { icon: Truck,   label: 'Hot Delivery'        },
                { icon: Star,    label: '4.8+ Avg Rating'     },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                  <div className="w-8 h-8 bg-green/8 rounded-xl flex items-center justify-center">
                    <Icon size={15} className="text-green" />
                  </div>
                  <p className="text-[10px] text-charcoal/40 font-medium">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Related dishes ── */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="mb-8">
              <p className="section-label">More in {food.category}</p>
              <h2 className="text-2xl font-bold text-forest">You Might Also Like</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item, i) => <FoodCard key={item._id} food={item} index={i} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// Missing import
function Truck({ size, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect width="7" height="7" x="14" y="10" rx="1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>
    </svg>
  )
}
