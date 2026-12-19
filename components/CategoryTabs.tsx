'use client'

import { useState } from 'react'

const categories = [
  'All',
  'Electronics',
  'Fashion',
  'Home & Garden',
  'Sports',
  'Toys & Hobbies',
  'Health & Beauty',
  'Automotive',
  'Industrial',
]

export default function CategoryTabs({ onCategoryChange }: { onCategoryChange: (category: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category)
    onCategoryChange(category)
  }

  return (
    <div className="mb-8 border-b border-slate-200 pb-3">
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-vermilion ${
              activeCategory === category
                ? 'bg-brand-navy text-white'
                : 'text-brand-slate hover:text-brand-navy hover:bg-slate-200/70'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}
