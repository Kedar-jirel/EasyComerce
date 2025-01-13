'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Star, Truck, ShieldCheck, ArrowLeft, AlertTriangle } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import Footer from '../../components/Footer'
import YouTubePlayer from '../../components/YouTubePlayer'
import RatingAndComments from '../../components/RatingAndComments'
import SimilarProducts from '../../components/SimilarProducts'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../../store/store'
import { fetchProductById, fetchProducts } from '../../store/productsSlice'
import { fetchRatings } from '../../store/ratingsSlice'
import { Button } from "@/components/ui/button"
import { useAuth } from '../../context/AuthContext'
import { addItemToCart } from '@/app/store/cartSlice'
import ProductDetailsShimmer from '@/app/components/ProductDetailsShimmer'

export default function ProductDetails() {
  const params = useParams()
  const productId = String(params.id)
  const count = Number(params.quantity??1)
  const dispatch = useDispatch<AppDispatch>()
  const { isLoggedIn } = useAuth()
  const router = useRouter()

  const product = useSelector((state: RootState) => state.products.selectedProduct)
  const status = useSelector((state: RootState) => state.products.status)
  const error = useSelector((state: RootState) => state.products.error)
  const comments = useSelector((state: RootState) => state.ratings.comments)

  const [quantity, setQuantity] = useState(count);

  useEffect(() => {
    dispatch(fetchProductById(productId))
    dispatch(fetchRatings(productId))
  }, [dispatch, productId])

  if (status === 'loading') {
    return <ProductDetailsShimmer />
  }

  if (status === 'failed') {
    return <div>Error: {error}</div>
  }

  if (!product) {
    return <div>Product not found</div>
  }

  const handleAddToCart = () => {
    if (isLoggedIn) {
      console.log("ProdcutId",product.id);
      dispatch(addItemToCart({ productId: product.id!, quantity }))
      alert(`Added ${quantity} ${product.name}(s) to cart!`)
    } else {
      router.push(`/login?redirect=/product/${productId}&action=addToCart`)
    }
  }

  const averageRating = comments.length > 0
    ? comments.reduce((sum, comment) => sum + comment.rating, 0) / comments.length
    : 0

  const getStockStatus = () => {
    if (product.stock === 0) {
      return (
        <div className="flex items-center text-red-600 mb-4">
          <AlertTriangle size={20} className="mr-2" />
          <span className="font-semibold">Out of Stock</span>
        </div>
      )
    } else if (product?.stock??0 <= 5) {
      return (
        <div className="flex items-center text-yellow-600 mb-4">
          <AlertTriangle size={20} className="mr-2" />
          <span className="font-semibold">Low Stock: Only {product.stock} left</span>
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen flex flex-col" key={productId}>
      <main className="flex-grow container mx-auto px-4 py-8">
        <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800 mb-4">
          <ArrowLeft size={20} className="mr-2" />
          Back to products
        </Link>
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <Image src={product.image} alt={product.name} width={400} height={400} className="w-full h-auto rounded-[6px] shadow-lg mb-4" />
            <YouTubePlayer videoId={product.videoId??""} />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
            <div className="flex items-center mb-4">
              <Star className="text-yellow-400 fill-current" size={20} />
              <span className="ml-1 text-lg">{averageRating.toFixed(1)}</span>
            </div>
            <p className="text-xl font-semibold mb-4">${product.price.toFixed(2)}</p>
            {getStockStatus()}
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-gray-600 mb-6">Category: {product.category}</p>
            <div className="flex items-center mb-6">
              <label htmlFor="quantity" className="mr-4">Quantity:</label>
              <input
                type="number"
                id="quantity"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="border rounded px-2 py-1 w-20"
                disabled={product.stock === 0}
              />
            </div>
            <Button 
              onClick={handleAddToCart}
              className={`w-48 bg-blue-600 hover:bg-blue-700 text-white  rounded-[6px] ${product.stock === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>
            <div className="space-y-4 mt-6">
              <div className="flex items-center">
                <Truck size={24} className="mr-2 text-gray-600" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center">
                <ShieldCheck size={24} className="mr-2 text-gray-600" />
                <span>Trade Assurance</span>
              </div>
            </div>
          </div>
        </div>
        <SimilarProducts currentProductId={product?.id??""} category={product.category??""} />
        <RatingAndComments productId={product.id??""} />
      </main>
      <Footer />
    </div>
  )
}

