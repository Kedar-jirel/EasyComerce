'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchTrendingProducts } from '../store/trendingProductsSlice'
import Shimmer from './Shimmer';
import { formatPrice } from '@/lib/format';

interface TrendingProductsProps {
  category: string;
}

export default function TrendingProducts({ category }: TrendingProductsProps) {
  const dispatch = useDispatch<AppDispatch>()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { products, status } = useSelector((state: RootState) => state.trendingProducts)
  const searchQuery = useSelector((state: RootState) => state.search.query)

  useEffect(() => {
    dispatch(fetchTrendingProducts(category))
  }, [dispatch, category])

  const filteredProducts = products.filter(product => 
    (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
     product.description?.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200
      const newScrollPosition = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount)
      scrollContainerRef.current.scrollTo({
        left: newScrollPosition,
        behavior: 'smooth'
      })
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      const handleWheel = (e: WheelEvent) => {
        e.preventDefault()
        container.scrollLeft += e.deltaY
      }
      container.addEventListener('wheel', handleWheel, { passive: false })
      return () => container.removeEventListener('wheel', handleWheel)
    }
  }, [])

  if (status === 'loading') {
    return (
      <div className="relative mb-8">
        <h2 className="text-2xl font-bold mb-4">Latest Trending in {category}</h2>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="flex-none w-48 border rounded-lg p-4 rounded-[6px]">
              <Shimmer className="w-full aspect-square mb-2 rounded-lg" />
              <Shimmer className="w-3/4 h-4 mb-1" />
              <Shimmer className="w-1/2 h-4 mb-1" />
              <div className="flex items-center mt-1">
                <Shimmer className="w-3 h-3 mr-1" />
                <Shimmer className="w-1/4 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if ((status === 'succeeded' || status === 'failed' ) && filteredProducts.length === 0) {
    return <></>;
  }

  return (
    <>{
      (filteredProducts.length === 0) ? <div></div> : <div className="relative mb-10">
      <h2 className="font-display text-2xl font-bold text-brand-navy mb-5">Latest Trending in {category}</h2>
      <div className="relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 text-brand-navy rounded-full p-2 z-10 transition-colors"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto scrollbar-hide space-x-4 pb-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredProducts.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id} className="flex-none w-52 group">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3.5">
                  <h3 className="font-display text-sm font-semibold text-brand-navy mb-1 truncate">{product.name}</h3>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-brand-navy tabular-nums truncate">{formatPrice(product.price)}</p>
                    <div className="flex items-center gap-1 text-xs text-brand-slate tabular-nums shrink-0">
                      <Star className="text-brand-amber fill-brand-amber" size={12} />
                      <span>{(product.rating ?? 0).toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 z-10"
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
    }
    </>
    
  )
}

