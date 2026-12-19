'use client'

import { useState } from 'react'
import Footer from './components/Footer'
import CategoryTabs from '../components/CategoryTabs'
import ImageSlider from './components/ImageSlider'
import TrendingProducts from './components/TrendingProducts'
import ForYouProducts from './components/ForYouProducts'
import ProductGrid from './components/ProductGrid'
import Header from './components/Header'; // Import the Header component

export default function Home() {
  const [category, setCategory] = useState('All')

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-6 py-8"> 
        <CategoryTabs onCategoryChange={handleCategoryChange} />
        <ImageSlider category={category} />
        <TrendingProducts category={category} />
        <ForYouProducts category={category} />
        <div id="catalog">
          <ProductGrid category={category} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

