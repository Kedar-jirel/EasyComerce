'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchImageSliders } from '../store/imageSliderSlice'

interface ImageSliderProps {
  category: string
}

export default function ImageSlider({ category }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { sliders } = useSelector((state: RootState) => state.imageSliders)
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(fetchImageSliders(category))
  }, [category, dispatch])

  useEffect(() => {
    setCurrentIndex(0)
  }, [category])

  const nextSlide = () => {
    if (sliders.length === 0) return
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliders.length)
  }

  const prevSlide = () => {
    if (sliders.length === 0) return
    setCurrentIndex((prevIndex) => (prevIndex - 1 + sliders.length) % sliders.length)
  }

  return (
    <div className="relative w-full h-[360px] md:h-[400px] mb-10 rounded-xl overflow-hidden bg-brand-navy">
      {sliders.map((image, index) => (
        <div
          key={image.id || index}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Image
            src={image.imageUrl}
            alt={`Featured ${category} highlight ${index + 1}`}
            fill
            priority={index === 0}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/50 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-14 max-w-xl text-white">
            <span className="text-xs font-medium text-brand-amber mb-2">
              {category === 'All' ? 'LogyCommerce Storefront' : category}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-3">
              Curated essentials for modern living.
            </h1>
            <p className="text-sm md:text-base text-slate-200 mb-6 leading-relaxed">
              Shop verified quality products with reliable shipping and streamlined checkout.
            </p>
            <div>
              <a
                href="#catalog"
                className="inline-flex items-center px-5 py-2.5 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Explore Products
              </a>
            </div>
          </div>
        </div>
      ))}
      {sliders.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-brand-navy/60 hover:bg-brand-navy/85 text-white p-2 rounded-full transition-colors z-20"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-brand-navy/60 hover:bg-brand-navy/85 text-white p-2 rounded-full transition-colors z-20"
          >
            <ChevronRight size={20} />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
            {sliders.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'w-6 bg-brand-vermilion' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
