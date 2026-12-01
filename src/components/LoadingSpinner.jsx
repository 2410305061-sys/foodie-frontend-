import { Leaf } from 'lucide-react'

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-2 border-forest/15 border-t-forest animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Leaf size={20} className="text-forest/50" />
        </div>
      </div>
      <p className="text-sm text-charcoal/40 font-medium">{message}</p>
    </div>
  )
}

// Card skeleton for food grids
export function FoodCardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="h-48 skeleton rounded-none" />
      <div className="p-4 space-y-2.5">
        <div className="h-4 skeleton w-3/4" />
        <div className="h-3 skeleton w-full" />
        <div className="h-3 skeleton w-2/3" />
        <div className="flex justify-between mt-4">
          <div className="h-5 skeleton w-16" />
          <div className="h-8 skeleton w-20 rounded-xl" />
        </div>
      </div>
    </div>
  )
}
