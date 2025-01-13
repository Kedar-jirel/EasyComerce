import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchProducts } from '../store/productsSlice'
import Shimmer from './Shimmer'
import { fetchBannersByCategory } from '../../app/store/bannerSlice'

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

  var filteredProducts ;
  if (!products || products.length === 0) {
    console.log("The products array is null, undefined, or empty.");
  } else {
    filteredProducts = products.filter(product =>
      (category === 'All' || product.category === category) &&
      (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
       product.description?.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  const nextBanner = () => {
    setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % banners.length)
  }

  const prevBanner = () => {
    setCurrentBannerIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length)
  }


  const getBannerContent = () => {
    if (bannerStatus === 'loading') {
      return (
        <div className="w-full bg-gray-200 h-48 animate-pulse rounded-lg"></div>
      )
    }

    if (bannerStatus === 'failed' || banners.length === 0) {
      return null
    }

    return (
      <div className="relative w-full h-[200px] mb-8">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500 ease-in-out ${
              index === currentBannerIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="w-full h-full bg-gradient-to-r from-green-600 to-orange-500 overflow-hidden shadow-lg rounded-[6px]">
              <div className="flex items-center justify-between p-6 h-full">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">{banner.title}</h3>
                  <p className="text-lg mb-4">{banner.description}</p>
                  <button className="bg-white text-sky-500 px-6 py-2 rounded-full font-semibold hover:bg-sky-100 transition-colors rounded-[6px]">
                    Shop Now
                  </button>
                </div>
                <div className="hidden md:block">
                  <Image 
                    src={banner.image}
                    alt={banner.title}
                    width={200} 
                    height={200}
                    className="rounded-[6px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={prevBanner}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 z-10"
          aria-label="Previous banner"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextBanner}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 z-10"
          aria-label="Next banner"
        >
          <ChevronRight size={24} />
        </button>
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {banners.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentBannerIndex ? 'bg-white' : 'bg-gray-400'
              }`}
            ></div>
          ))}
        </div>
      </div>
    )
  }


  const bannerContent = getBannerContent()

  if (status === 'loading') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="border rounded-[6px] p-4">
            <Shimmer className="w-full aspect-square mb-4 rounded-lg" />
            <Shimmer className="w-3/4 h-6 mb-2" />
            <Shimmer className="w-1/2 h-4 mb-2" />
            <div className="flex items-center">
              <Shimmer className="w-4 h-4 mr-1" />
              <Shimmer className="w-1/4 h-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (status === 'failed') {
    return <div>Error: {error}</div>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{category === 'All' ? 'All Products' : `${category} Products`}</h2>
      {filteredProducts != null && filteredProducts.length === 0 ? (
        <p>No products found matching your search criteria.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {filteredProducts != null &&  filteredProducts.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id} className="border rounded-[6px] p-4 hover:shadow-lg transition-shadow">
                <div className="relative aspect-square mb-4 rounded-[6px]">
                  <Image 
                    src={product.image}
                    alt={product.name} 
                    layout="fill" 
                    objectFit="cover" 
                    className="rounded-[6px]"
                  />
                </div>
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-2">${product.price.toFixed(2)}</p>
                <div className="flex items-center">
                  <Star className="text-yellow-400 fill-current" size={16} />
                  <span className="ml-1 text-sm text-gray-600">{product.rating}</span>
                </div>
              </Link>
            ))}
          </div>
          {getBannerContent()}

        </>
      )}
    </div>
  )
}

