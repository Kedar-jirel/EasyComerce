'use client'

import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/app/store/store'
import {
  createProduct,
  updateProduct,
  fetchProducts,
  deleteProduct,
  Product,
} from '@/app/store/productsSlice'
import { extractApiError } from '@/app/services/api'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Trash2, PencilIcon, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import ConfirmDialog from '@/app/components/ConfirmDialog'
import { formatPrice } from '@/lib/format'

const categories = [
  'Electronics',
  'Fashion',
  'Home & Garden',
  'Sports',
  'Toys & Hobbies',
  'Health & Beauty',
  'Automotive',
  'Industrial',
]

const emptyProduct: Product = {
  name: '',
  price: 0,
  description: '',
  category: '',
  image: '',
  videoId: '',
  stock: 0,
  trending: false,
  foryou: false,
}

const PRODUCTS_PER_PAGE = 5

export default function AdminProducts() {
  const dispatch = useDispatch<AppDispatch>()

  const products = useSelector((state: RootState) => state.products.list)
  const status = useSelector((state: RootState) => state.products.status)
  const error = useSelector((state: RootState) => state.products.error)

  const [product, setProduct] = useState<Product>(emptyProduct)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null)

  const isEditing = Boolean(product.id)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  const orderedProducts = useMemo(() => [...products].reverse(), [products])
  const totalPages = Math.max(1, Math.ceil(orderedProducts.length / PRODUCTS_PER_PAGE))

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const currentProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE
    return orderedProducts.slice(start, start + PRODUCTS_PER_PAGE)
  }, [orderedProducts, currentPage])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setProduct((prev) => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? (value === '' ? 0 : Number(value)) : value,
    }))
  }

  const handleCheckboxChange = (name: 'trending' | 'foryou', checked: boolean) => {
    setProduct((prev) => ({
      ...prev,
      [name]: checked,
    }))
  }

  const handleEdit = (selected: Product) => {
    setProduct({
      id: selected.id,
      name: selected.name || '',
      price: Number(selected.price ?? 0),
      description: selected.description || '',
      category: selected.category || '',
      image: selected.image || '',
      videoId: selected.videoId || '',
      stock: Number(selected.stock ?? 0),
      trending: Boolean(selected.trending),
      foryou: Boolean(selected.foryou),
    })
  }

  const handleCancel = () => {
    setProduct(emptyProduct)
  }

  const confirmDelete = () => {
    if (!deleteTargetId) return
    const id = deleteTargetId
    setDeleteTargetId(null)
    dispatch(deleteProduct(id))
      .unwrap()
      .then(() => {
        toast.success('Product deleted successfully')
        dispatch(fetchProducts())
      })
      .catch((err) => {
        toast.error(extractApiError(err, 'Failed to delete product.').message)
      })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !product.name.trim() ||
      Number(product.price) <= 0 ||
      !product.description?.trim() ||
      !product.category?.trim() ||
      !product.image.trim()
    ) {
      toast.error('Please fill out name, positive price, description, category, and image URL.')
      return
    }

    const payload: Product = {
      ...product,
      name: product.name.trim(),
      description: product.description.trim(),
      category: product.category.trim(),
      image: product.image.trim(),
      videoId: product.videoId?.trim() || '',
      price: Number(product.price),
      stock: Number(product.stock ?? 0),
    }

    setIsSubmitting(true)
    try {
      if (isEditing) {
        await dispatch(updateProduct(payload)).unwrap()
        toast.success('Product updated successfully')
      } else {
        await dispatch(createProduct(payload)).unwrap()
        toast.success('Product added successfully')
      }
      setProduct(emptyProduct)
      dispatch(fetchProducts())
    } catch (err) {
      toast.error(extractApiError(err, 'Failed to save product.').message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full lg:w-[380px] shrink-0 bg-white border border-slate-200 rounded-xl p-6 h-fit">
        <h2 className="font-display text-xl font-bold text-brand-navy mb-5">
          {isEditing ? 'Update Product' : 'Add New Product'}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-brand-navy mb-1">
              Product Name
            </label>
            <Input
              className="rounded-lg border-slate-200"
              type="text"
              id="name"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-brand-navy mb-1">
                Price (Rs.)
              </label>
              <Input
                className="rounded-lg border-slate-200 tabular-nums"
                type="number"
                min="0"
                step="0.01"
                id="price"
                name="price"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="stock" className="block text-sm font-medium text-brand-navy mb-1">
                Stock
              </label>
              <Input
                className="rounded-lg border-slate-200 tabular-nums"
                type="number"
                min="0"
                step="1"
                id="stock"
                name="stock"
                value={product.stock ?? 0}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-brand-navy mb-1">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={product.description || ''}
              onChange={handleChange}
              rows={3}
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div>
            <label htmlFor="videoId" className="block text-sm font-medium text-brand-navy mb-1">
              YouTube Video ID (optional)
            </label>
            <Input
              className="rounded-lg border-slate-200"
              type="text"
              id="videoId"
              name="videoId"
              placeholder="e.g. dQw4w9WgXcQ"
              value={product.videoId || ''}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-brand-navy mb-1">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={product.category || ''}
              onChange={handleChange}
              required
              className="w-full h-10 px-3 border border-slate-200 rounded-lg text-sm bg-white text-brand-navy"
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-brand-navy mb-1">
              Image URL
            </label>
            <Input
              className="rounded-lg border-slate-200"
              type="text"
              id="image"
              name="image"
              placeholder="https://..."
              value={product.image}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex items-center gap-6 pt-1">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isTrending"
                checked={Boolean(product.trending)}
                onCheckedChange={(checked) => handleCheckboxChange('trending', Boolean(checked))}
              />
              <label htmlFor="isTrending" className="text-sm text-brand-navy cursor-pointer">
                Trending
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isForYou"
                checked={Boolean(product.foryou)}
                onCheckedChange={(checked) => handleCheckboxChange('foryou', Boolean(checked))}
              />
              <label htmlFor="isForYou" className="text-sm text-brand-navy cursor-pointer">
                For You
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              className="flex-1 rounded-lg border-slate-200"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg"
            >
              {isSubmitting ? 'Saving...' : isEditing ? 'Update' : 'Add Product'}
            </Button>
          </div>
        </form>
      </div>

      <div className="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-brand-navy">Product List</h2>
            <p className="text-xs text-brand-slate tabular-nums">
              {products.length} product{products.length === 1 ? '' : 's'}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => dispatch(fetchProducts())}
            className="rounded-lg"
          >
            <RefreshCw className="h-4 w-4 mr-1.5" />
            Refresh
          </Button>
        </div>

        {status === 'failed' && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-crimson">
            Error loading products: {error}
          </div>
        )}

        {status === 'loading' && products.length === 0 ? (
          <div className="py-12 text-center text-sm text-brand-slate">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="py-12 text-center text-sm text-brand-slate">
            No products found in the backend catalog yet.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-sm border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-left text-brand-slate">
                  <tr>
                    <th className="px-4 py-3 font-medium">Image</th>
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Description</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {currentProducts.map((item) => (
                    <tr key={item.id || item.name} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <img
                          src={item.image || '/placeholder.svg'}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover rounded-lg border border-slate-200"
                        />
                      </td>
                      <td className="px-4 py-3 font-medium text-brand-navy">{item.name}</td>
                      <td className="px-4 py-3 text-brand-slate whitespace-nowrap">
                        {item.category || '—'}
                      </td>
                      <td className="px-4 py-3 tabular-nums font-medium text-brand-navy whitespace-nowrap">
                        {formatPrice(item.price)}
                      </td>
                      <td className="px-4 py-3 text-brand-slate max-w-xs truncate">
                        {item.description || '—'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            aria-label={`Edit ${item.name}`}
                            className="p-1.5 rounded-md text-brand-navy hover:bg-slate-100 hover:text-brand-vermilion transition-colors"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => item.id && setDeleteTargetId(item.id)}
                            aria-label={`Delete ${item.name}`}
                            className="p-1.5 rounded-md text-brand-crimson hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className="text-xs text-brand-slate tabular-nums">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        onOpenChange={(open) => {
          if (!open) setDeleteTargetId(null)
        }}
        title="Delete product?"
        description="Are you sure you want to delete this product? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
      />
    </div>
  )
}
