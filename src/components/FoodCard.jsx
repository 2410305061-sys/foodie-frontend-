import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Star, Clock, Plus, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { showToast } from './Toast'
import { scaleIn } from '../utils/motion'

export default function FoodCard({ food, index = 0 }) {
  const { addToCart, cartItems } = useCart()
  const isInCart = cartItems.some(i => i._id === food._id)

  const handleAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(food)
    showToast(`${food.name} added to cart`, 'cart')
  }

  // random veg (seed by id last char for consistency)
  const isVeg = parseInt(food._id?.slice(-1), 16) % 2 === 0

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      custom={index}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="card group cursor-pointer"
    >
      <Link to={`/foods/${food._id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden h-48 bg-cream">
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80' }}
            loading="lazy"
          />
          {/* Veg/NonVeg badge */}
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-lg flex items-center gap-1.5">
            <span className={isVeg ? 'veg-dot' : 'nonveg-dot'} />
            <span className="text-[10px] font-semibold text-charcoal/70">{isVeg ? 'VEG' : 'NON-VEG'}</span>
          </div>
          {/* Rating pill */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-sm">
            <Star size={11} className="text-gold fill-gold" />
            <span className="text-xs font-bold text-charcoal">{food.rating?.toFixed(1)}</span>
          </div>
          {/* Category tag */}
          <div className="absolute bottom-3 left-3">
            <span className="badge badge-green bg-white/90 text-green backdrop-blur-sm">{food.category}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <h3 className="font-semibold text-charcoal text-sm leading-tight truncate">{food.name}</h3>
          <p className="text-xs text-charcoal/45 mt-1 line-clamp-2 leading-relaxed">{food.description}</p>

          <div className="flex items-center gap-3 mt-2.5">
            <div className="flex items-center gap-1 text-xs text-charcoal/40">
              <Clock size={11} />
              <span>{food.preparationTime} min</span>
            </div>
          </div>

          {/* Price + Add */}
          <div className="flex items-center justify-between mt-3.5">
            <div>
              <span className="text-lg font-bold text-forest">₹{food.price}</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleAdd}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                isInCart
                  ? 'bg-green/10 text-green border border-green/20'
                  : 'bg-forest text-white hover:bg-green'
              }`}
            >
              {isInCart ? <><Check size={13} /> Added</> : <><Plus size={13} /> Add</>}
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
