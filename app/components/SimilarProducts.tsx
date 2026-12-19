'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchSimilarProducts } from '../store/similarProductsSlice'
import Shimmer from './Shimmer';
import { formatPrice } from '@/lib/format';

interface SimilarProductsProps {
  currentProductId: String;
  category: string;
}

export default function SimilarProducts({ currentProductId, category }: SimilarProductsProps) {
  const dispatch = useDispatch<AppDispatch>()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { products, status } = useSelector((state: RootState) => state.similarProducts)

  useEffect(() => {
    dispatch(fetchSimilarProducts({ productId: currentProductId, category }))
  }, [currentProductId, category])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth * 0.8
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
        if (e.deltaY !== 0) {
          e.preventDefault()
          container.scrollLeft += e.deltaY
        }
      }
      container.addEventListener('wheel', handleWheel, { passive: false })
      return () => container.removeEventListener('wheel', handleWheel)
    }
  }, [])

  if (status === 'loading') {
    return (
      <div className="w-full mb-8">
        <h2 className="text-2xl font-bold mb-4">Similar Products</h2>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {[...Array(4)].map((_, index) => (
            <div key={index} className="flex-none w-48 sm:w-56 md:w-64 border rounded-lg p-4 rounded-[6px]">
              <Shimmer className="w-full aspect-square mb-2 rounded-lg" />
              <Shimmer className="w-3/4 h-4 mb-1" />
              <Shimmer className="w-1/2 h-4 mb-1" />
              <div className="flex items-center mt-1">
                <Shimmer className="w-4 h-4 mr-1" />
                <Shimmer className="w-1/4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return null
  }

  return (
    <div className="w-full mb-8">
      <h2 className="font-display text-2xl font-bold text-brand-navy mb-4">Similar Products</h2>
      <div className="relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white border border-slate-200 hover:bg-slate-50 text-brand-navy rounded-full p-2 z-10 shadow-sm"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto scrollbar-hide space-x-4 pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="flex-none w-48 sm:w-56 md:w-64 group">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md hover:border-slate-300 transition-all h-full flex flex-col">
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden flex-shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3.5 flex flex-col flex-1">
                  <h3 className="font-display text-sm font-semibold text-brand-navy mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center justify-between mt-auto">
                    <p className="text-sm font-bold text-brand-navy tabular-nums">{formatPrice(product.price)}</p>
                    <div className="flex items-center gap-1 text-xs text-brand-slate tabular-nums">
                      <Star className="text-brand-amber fill-brand-amber" size={14} />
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
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-100 rounded-full p-2 z-10 shadow-md"
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}

