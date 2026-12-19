"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { createProduct, fetchProducts, deleteProduct, Product } from "@/app/store/productsSlice";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, PencilIcon } from "lucide-react";
import { toast } from "sonner";
import ConfirmDialog from "@/app/components/ConfirmDialog";
import { formatPrice } from "@/lib/format";

export default function AdminProducts() {
  const dispatch = useDispatch<AppDispatch>();

  const categories = [
  'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Toys & Hobbies', 'Health & Beauty', 'Automotive', 'Industrial'
  ]

  const products = useSelector((state: RootState) => state.products.list);
  const status = useSelector((state: RootState) => state.products.status);
  const error = useSelector((state: RootState) => state.products.error);
  const [title, setButtonTitle] = useState<String>("Add New Product");
  const [product, setProduct] = useState<Product>({
    name: "",
    price: 0,
    description: "",
    category: "",
    image: "",
    videoId: "",
    trending: false,
    foryou: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(5);  // You can change this number
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const type = (e.target as HTMLInputElement).type;
    setProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {

    setProduct((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProduct((prev) => ({
          ...prev,
          image: file.name, // or the file URL after uploading it to a server
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (product: Product) => {
    console.log(product);
    setProduct(product);
    setButtonTitle("Update Product")
  };


  const handleDelete = (productId: string) => {
    setDeleteTargetId(productId);
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    const id = deleteTargetId;
    setDeleteTargetId(null);
    dispatch(deleteProduct(id))
      .unwrap()
      .then(() => {
        toast.success("Product deleted successfully");
        dispatch(fetchProducts());
      })
      .catch((err: Error) => toast.error("Failed to delete product: " + err.message));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !product.name ||
      !product.price ||
      !product.description ||
      !product.category ||
      !product.image
    ) {
      toast.error("Please fill out all required fields.");
      return;
    }
    
    setIsSubmitting(true);
    try {
      // Dispatch the action to add the product to the Redux store
      await dispatch(createProduct(product)).unwrap(); // Assuming createProduct is async
      toast.success(title === "Update Product" ? "Product updated successfully" : "Product added successfully");
      // Reset the form after successful submission
      setProduct({
        name: "",
        price: 0,
        description: "",
        category: "",
        image: "",
        videoId: "",
        trending:false,
        foryou: false
      });
      setButtonTitle("Add New Product");
      dispatch(fetchProducts());
    } catch (error) {
      toast.error("Failed to save product.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") {
    return <div>Loading products....</div>;
  }

  if (status === "failed") {
    return <div>Error: {error}</div>;
  }

  // Pagination Logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(products.length / productsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleCancel = () => {
    setProduct({
      name: "",
      price: 0,
      description: "",
      category: "",
      image: "",
    });
    setButtonTitle("Add New Product"); // Reset the button title
  };


  return (
    <div className="flex gap-6 p-6">
      {/* Add Product Form */}
      <div className="w-1/3 bg-white rounded-[6px]  p-6">
        <h2 className="text-2xl font-semibold mb-6">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-1">
              Product Name
            </label>
            <Input
            className="rounded-[4px]"
              type="text"
              id="name"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="price" className="block mb-1">
              Price
            </label>
            <Input
              className="rounded-[4px]"
              type="number"
              id="price"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block mb-1">
              Youtube Video Id
            </label>
            <Input
              className="rounded-[4px]"
              type="text"
              id="description"
              name="description"
              value={product.description}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="videoId" className="block mb-1">
              Description
            </label>
            <Input
              className="rounded-[4px]"
              type="text"
              id="videoId"
              name="videoId"
              value={product.videoId}
              onChange={handleChange}
              required
            />
          </div>
           <div>
            <label htmlFor="category" className="block mb-1">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={product.category}
              onChange={handleChange}
              required
              className="w-full p-2 border border-gray-300 rounded-[4px]"
            >
              <option value="" disabled>Select a category</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="image" className="block mb-1">
              Image
            </label>
            <Input
              // className="rounded-[4px]"
              type="text"
              id="image"
              name="image"
              value={product.image}
              onChange={handleChange}
              required
            />
          </div>
          {/* <div>
            <label htmlFor="image" className="block mb-1">
              Image
            </label>
            <div className="flex items-center">
          <Input
            type="text"
            id="image"
            name="image"
            readOnly= {false}
            value={product.image || ""}
            // disabled
            className="w-full mr-2"
          />
          <Button
            onClick={() => document.getElementById("imageInput")?.click()}
            type="button"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Choose Image
          </Button>
          <input
            id="imageInput"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>
          </div> */}
         <div className="flex items-center space-x-2">
  <Checkbox
    id="isTrending"
    name="isTrending"
    checked={product.trending ?? false}
    onCheckedChange={(checked) => handleCheckboxChange("trending", !!checked)}
  />
  <label htmlFor="isTrending">Trending Product</label>
</div>
<div className="flex items-center space-x-2">
  <Checkbox
    id="isForYou"
    name="isForYou"
    checked={product.foryou ?? false}
    onCheckedChange={(checked) => handleCheckboxChange("foryou", !!checked)}
  />
  <label htmlFor="isForYou">For You Product</label>
</div>
          <div className="flex space-x-4">
       <Button
            type="button"
            onClick={handleCancel}
            className="w-48 bg-gray-400 hover:bg-gray-500 text-white rounded-[6px]"
          >
            Cancel
          </Button>
          <Button 
              onClick={handleSubmit}
              type="submit" 
              disabled={isSubmitting}
              className={`w-48 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg`}>
                {isSubmitting ? "Adding..." : title}
            </Button>
            </div>
        </form>
      </div>

      {/* Product List with Pagination */}
      <div className="w-2/3 bg-white rounded-[6px] p-6">
        <h2 className="text-2xl font-semibold mb-6">Product List</h2>
        <div className="space-y-4">
          {products.length === 0 ? (
            <p>No products found matching your search criteria.</p>
          ) : (
            <div className="container">
              <table className="table-auto w-full border-collapse border border-gray-300">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2">Image</th>
                    <th className="border border-gray-300 px-4 py-2">Name</th>
                    <th className="border border-gray-300 px-4 py-2">Price</th>
                    <th className="border border-gray-300 px-4 py-2">Description</th>
                    <th className="border border-gray-300 px-4 py-2"></th>
                    <th className="border border-gray-300 px-4 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {currentProducts.reverse().map((product) => (
                    <tr key={product.id}>
                      <td className="border border-gray-300 px-4 py-2">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-[6px]"
                        />
                      </td>
                      <td className="border border-gray-300 px-4 py-2">{product.name}</td>
                      <td className="border border-gray-300 px-4 py-2 tabular-nums">{formatPrice(product.price)}</td>
                      <td className="border border-gray-300 px-4 py-2 text-left">
                        {product.description}
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        <button
                          onClick={() =>  {
                            handleDelete(product.id!);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                      <td className="border border-gray-300 px-4 py-2">
                        <button
                          onClick={() => {
                            handleEdit(product);
                          }}
                          className="text-brand-navy hover:text-brand-vermilion"
                        >
                          <PencilIcon size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Controls */}
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Previous
                </button>
                <div className="flex space-x-2">
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handlePageChange(index + 1)}
                      className={`px-4 py-2 rounded-lg ${currentPage === index + 1 ? 'bg-brand-navy text-white' : 'bg-slate-200 text-brand-navy'}`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="bg-gray-300 px-4 py-2 rounded"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        onOpenChange={(open) => {
          if (!open) setDeleteTargetId(null);
        }}
        title="Delete product?"
        description="Are you sure you want to delete this product? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
      />
    </div>
  );
}
