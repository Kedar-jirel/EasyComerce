'use client'

import { useState } from 'react'

const categories = [
  'All', 'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Toys & Hobbies', 'Health & Beauty', 'Automotive', 'Industrial'
]

export default function CategoryTabs({ onCategoryChange }: { onCategoryChange: (category: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category)
    onCategoryChange(category)
  }

  return (
    <div className="mb-8">
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`px-4 py-2 text-sm font-medium rounded-[6px] transition-colors ${
              activeCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}

