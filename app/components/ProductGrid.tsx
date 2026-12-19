'use client'

import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchProducts } from '../store/productsSlice'
import Shimmer from './Shimmer'
import { fetchBannersByCategory } from '../../app/store/bannerSlice'
import { formatPrice } from '@/lib/format'

interface ProductGridProps {
  category: string;
}

export default function ProductGrid({ category }: ProductGridProps) {
  const dispatch = useDispatch<AppDispatch>()
  const products = useSelector((state: RootState) => state.products.list)
  const status = useSelector((state: RootState) => state.products.status)
  const error = useSelector((state: RootState) => state.products.error)
  const searchQuery = useSelector((state: RootState) => state.search.query)
  const banners = useSelector((state: RootState) => state.banner.data)
  const bannerStatus = useSelector((state: RootState) => state.banner.status)
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchBannersByCategory(category))
  }, [dispatch, category])

  const filteredProducts = products?.length
    ? products.filter(
        (product) =>
          (category === 'All' || product.category === category) &&
          (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : []

  const nextBanner = () => {
    if (banners.length === 0) return
    setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % banners.length)
  }

  const prevBanner = () => {
    if (banners.length === 0) return
    setCurrentBannerIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length)
  }

  const getBannerContent = () => {
    if (bannerStatus === 'loading') {
      return <div className="w-full bg-slate-200 h-48 animate-pulse rounded-xl"></div>
    }

    if (bannerStatus === 'failed' || banners.length === 0) {
      return null
    }

    return (
      <div className="relative w-full h-[220px] mb-10 rounded-xl overflow-hidden">
        {banners.map((banner, index) => (
          <div
            key={banner.id || index}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              index === currentBannerIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="w-full h-full bg-brand-navy-gradient relative overflow-hidden">
              <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-brand-gradient opacity-20 blur-3xl" aria-hidden="true" />
              <div className="flex items-center justify-between p-8 md:p-10 h-full relative z-10">
                <div className="text-white max-w-lg">
                  <p className="text-xs font-medium text-brand-amber mb-2">Featured Offer</p>
                  <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">{banner.title}</h3>
                  <p className="text-sm md:text-base text-slate-300 mb-5">{banner.description}</p>
                  <button
                    type="button"
                    onClick={nextBanner}
                    className="bg-brand-vermilion hover:bg-brand-vermilion-dark text-white px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors"
                  >
                    Shop Collection
                  </button>
                </div>
                <div className="hidden md:block shrink-0">
                  <Image
                    src={banner.image || '/placeholder.jpg'}
                    alt={banner.title || 'Promotional banner'}
                    width={180}
                    height={160}
                    className="rounded-lg object-cover h-40 w-44 border border-white/10"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
        {banners.length > 1 && (
          <>
            <button
              onClick={prevBanner}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/25 text-white rounded-full p-2 z-20 transition-colors"
              aria-label="Previous banner"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextBanner}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/15 hover:bg-white/25 text-white rounded-full p-2 z-20 transition-colors"
              aria-label="Next banner"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
    )
  }

  if (status === 'loading') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="bg-white border border-slate-200 rounded-xl p-4">
            <Shimmer className="w-full aspect-square mb-4 rounded-lg" />
            <Shimmer className="w-3/4 h-5 mb-2" />
            <Shimmer className="w-1/2 h-4 mb-2" />
            <Shimmer className="w-1/4 h-4" />
          </div>
        ))}
      </div>
    )
  }

  if (status === 'failed') {
    return <div className="text-brand-crimson py-6">Error loading products: {error}</div>
  }

  return (
    <section className="mb-12">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-brand-navy">
          {category === 'All' ? 'All Products' : `${category} Products`}
        </h2>
        <span className="text-sm text-brand-slate tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
        </span>
      </div>
      {filteredProducts.length === 0 ? (
        <p className="text-brand-slate py-8">No products found matching your search criteria.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {filteredProducts.map((product) => (
              <Link
                href={`/product/${product.id}`}
                key={product.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <span className="text-xs text-brand-slate mb-1">
                    {product.category || 'General'}
                  </span>
                  <h3 className="font-display text-base font-semibold text-brand-navy mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-base font-bold text-brand-navy tabular-nums">
                      {formatPrice(product.price)}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-brand-slate tabular-nums">
                      <Star className="text-brand-amber fill-brand-amber" size={14} />
                      <span>{(product.rating ?? 0).toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {getBannerContent()}
        </>
      )}
    </section>
  )
}
