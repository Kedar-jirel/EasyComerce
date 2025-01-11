import { Star } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchProducts } from '../store/productsSlice'
import Shimmer from './Shimmer'

interface ProductGridProps {
  category: string;
}


export default function ProductGrid({ category }: ProductGridProps) {
  const dispatch = useDispatch<AppDispatch>()
  const products = useSelector((state: RootState) => state.products.list)
  const status = useSelector((state: RootState) => state.products.status)
  const error = useSelector((state: RootState) => state.products.error)
  const searchQuery = useSelector((state: RootState) => state.search.query)

  useEffect(() => {
      dispatch(fetchProducts())
  }, [category])

  var filteredProducts ;
  if (!products || products.length === 0) {
    console.log("The products array is null, undefined, or empty.");
  } else {
    filteredProducts = products.filter(product =>
      (category === 'All' || product.category === category) &&
      (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
       product.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }

  const getBannerContent = () => {
    switch (category) {
      case 'Electronics':
        return {
          title: 'Tech Deals!',
          description: 'Get up to 30% off on the latest gadgets',
          buttonText: 'Shop Electronics',
          image: '/placeholder.svg?height=200&width=200&text=Electronics+Offer'
        }
      case 'Fashion':
        return {
          title: 'Fashion Sale!',
          description: 'New arrivals - 20% off for a limited time',
          buttonText: 'Shop Fashion',
          image: '/placeholder.svg?height=200&width=200&text=Fashion+Sale'
        }
      default:
        return {
          title: 'Special Offer!',
          description: 'Get 20% off on your first purchase',
          buttonText: 'Shop Now',
          image: '/placeholder.svg?height=200&width=200&text=Special+Offer'
        }
    }
  }

  const bannerContent = getBannerContent()

  if (status === 'loading') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="border rounded-lg p-4">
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
              <Link href={`/product/${product.id}`} key={product.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                <div className="relative aspect-square mb-4">
                  <Image 
                    src={product.image}
                    alt={product.name} 
                    layout="fill" 
                    objectFit="cover" 
                    className="rounded-lg"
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
          <div className="w-full bg-gradient-to-r from-sky-500 to-orange-500 rounded-lg overflow-hidden shadow-lg">
            <div className="flex items-center justify-between p-6">
              <div className="text-white">
                <h3 className="text-2xl font-bold mb-2">{bannerContent.title}</h3>
                <p className="text-lg mb-4">{bannerContent.description}</p>
                <button className="bg-white text-sky-500 px-6 py-2 rounded-full font-semibold hover:bg-sky-100 transition-colors">
                  {bannerContent.buttonText}
                </button>
              </div>
              <div className="hidden md:block">
                <Image 
                  src={bannerContent.image}
                  alt={bannerContent.title}
                  width={200} 
                  height={200}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

