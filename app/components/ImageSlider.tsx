'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchImageSliders } from '../store/imageSliderSlice'

interface ImageSliderProps{
  category:string
}

// const sliderImages = {
//   'All': [
//     '/placeholder.svg?height=400&width=800&text=Featured+Products',
//     '/placeholder.svg?height=400&width=800&text=New+Arrivals',
//     '/placeholder.svg?height=400&width=800&text=Best+Sellers',
//   ],
//   'Electronics': [
//     '/placeholder.svg?height=400&width=800&text=Latest+Gadgets',
//     '/placeholder.svg?height=400&width=800&text=Smart+Home+Devices',
//     '/placeholder.svg?height=400&width=800&text=Computer+Accessories',
//   ],
//   'Fashion': [
//     '/placeholder.svg?height=400&width=800&text=Summer+Collection',
//     '/placeholder.svg?height=400&width=800&text=Trendy+Accessories',
//     '/placeholder.svg?height=400&width=800&text=Footwear+Sale',
//   ],
//   'Home & Garden': [
//     '/placeholder.svg?height=400&width=800&text=Outdoor+Furniture',
//     '/placeholder.svg?height=400&width=800&text=Kitchen+Essentials',
//     '/placeholder.svg?height=400&width=800&text=Home+Decor',
//   ],
//   'Sports': [
//     '/placeholder.svg?height=400&width=800&text=Fitness+Equipment',
//     '/placeholder.svg?height=400&width=800&text=Team+Sports+Gear',
//     '/placeholder.svg?height=400&width=800&text=Outdoor+Adventures',
//   ],
//   'Toys & Hobbies': [
//     '/placeholder.svg?height=400&width=800&text=Educational+Toys',
//     '/placeholder.svg?height=400&width=800&text=Collectibles',
//     '/placeholder.svg?height=400&width=800&text=Board+Games',
//   ],
//   'Health & Beauty': [
//     '/placeholder.svg?height=400&width=800&text=Skincare+Essentials',
//     '/placeholder.svg?height=400&width=800&text=Wellness+Products',
//     '/placeholder.svg?height=400&width=800&text=Makeup+Trends',
//   ],
//   'Automotive': [
//     '/placeholder.svg?height=400&width=800&text=Car+Accessories',
//     '/placeholder.svg?height=400&width=800&text=Auto+Parts',
//     '/placeholder.svg?height=400&width=800&text=Car+Care+Products',
//   ],
//   'Industrial': [
//     '/placeholder.svg?height=400&width=800&text=Safety+Equipment',
//     '/placeholder.svg?height=400&width=800&text=Industrial+Machinery',
//     '/placeholder.svg?height=400&width=800&text=Construction+Tools',
//   ],
// }

export default function ImageSlider({ category }:ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { sliders, status } = useSelector((state: RootState) => state.imageSliders)
  const dispatch = useDispatch<AppDispatch>()

  console.log(category);

  useEffect(() => {
    dispatch(fetchImageSliders(category))
  }, [category])

  useEffect(() => {
    setCurrentIndex(0)
  }, [category])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliders.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + sliders.length) % sliders.length)
  }

  console.log(sliders);

  return (
    <div className="relative w-full h-[400px] mb-8">
      {sliders.map((image, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out  ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image src={image.imageUrl} alt={`Slide ${index + 1}`} layout="fill" objectFit="cover" className='rounded-[6px]' />
        </div>
      ))}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
      >
        <ChevronRight size={24} />
      </button>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {sliders.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? 'bg-white' : 'bg-gray-400'
            }`}
          ></div>
        ))}
      </div>
    </div>
  )
}

