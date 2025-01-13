"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { Trash2, PencilIcon } from "lucide-react";
import { Banner , deleteBanner,  fetchBannersByCategory} from "@/app/store/bannerSlice";


interface AdminProductsProps {
    onEdit: (banner: Banner) => void; // Callback for editing a product
  }

export default function AdminBannerList({onEdit}:AdminProductsProps) {

  const banner = useSelector((state: RootState) => state.banner.data);
  const dispatch = useDispatch<AppDispatch>()
  const status = useSelector((state: RootState) => state.banner.status);
  const error = useSelector((state: RootState) => state.banner.error);
  const [currentPage, setCurrentPage] = useState(1);
  const [bannerPerPage] = useState(5); 


  
  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleDelete = (id: string) => {
    
    if (window.confirm("Are you sure you want to delete this product?")) {
        dispatch(deleteBanner(id))
          .unwrap()
          .then(() => {
            alert("Product deleted successfully!");
            dispatch(fetchBannersByCategory("All"));
          })
          .catch((err: Error) => alert("Failed to delete product: " + err.message));
      }
  };

  // Handle Edit
  const handleEdit = (banner: Banner) => {
    onEdit(banner);
  };

  // Handle Search
  const handleSearch = (query: string) => {
    // setSearchQuery(query);
    console.log("Search query:", query);
  };


  useEffect(() => {
    dispatch(fetchBannersByCategory("All"));
  }, []);

  if (status === "loading") {
    return <div>Loading products....</div>;
  }

  if (status === "failed") {
    return <div>Error: {error}</div>;
  }

  // Pagination Logic
  const indexOfLastProduct = currentPage * bannerPerPage;
  const indexOfFirstProduct = indexOfLastProduct - bannerPerPage;
  const currentProducts = banner.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(banner.length / bannerPerPage);


  return (
      <div className="w-2/3 bg-white rounded-lg shadow p-6 ">
        <h2 className="text-2xl font-semibold mb-6">Product List</h2>
        <div className="space-y-4">
          {banner.length === 0 ? (
            <p>No products found matching your search criteria.</p>
          ) : (
            <div className="container">
              <table className="table-auto w-full border-collapse border border-gray-300">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2">Image</th>
                    <th className="border border-gray-300 px-4 py-2">Title</th>
                    <th className="border border-gray-300 px-4 py-2">Description</th>
                    <th className="border border-gray-300 px-4 py-2">Category</th>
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
                          alt={product.title}
                          className="w-20 h-20 object-cover rounded-[6px]"
                        />
                      </td>
                      <td className="border border-gray-300 px-4 py-2">{product.title}</td>
                      <td className="border border-gray-300 px-4 py-2">Rs.{product.description}</td>
                      <td className="border border-gray-300 px-4 py-2 text-left">
                        {product.category}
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
                          className="text-blue-500 hover:text-blue-700"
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
                      className={`px-4 py-2 rounded ${currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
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

  );
}
