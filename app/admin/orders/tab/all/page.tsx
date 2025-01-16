import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllOrders, updateOrder } from "@/app/store/orderSlice";
import { RootState, AppDispatch } from "@/app/store/store";
import { Eye, ChevronDown, Search } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface OrderProps {
  type: string;
}

export default function AllOrders({ type }: OrderProps) {
  
  const orders = useSelector((state: RootState) => state.orders.orders);
  const status = useSelector((state: RootState) => state.orders.status);
  const error = useSelector((state: RootState) => state.orders.error);
  const dispatch = useDispatch<AppDispatch>();


  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); 


  const rowsOptions = [10, 20, 50, 100]; // Options for rows per page


  // Paginate filtered items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = orders?.slice(indexOfFirstItem, indexOfLastItem);


  const totalPages = Math.ceil((orders?.length || 0) / itemsPerPage);

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRowsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to first page when rows per page change
  };

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    dispatch(updateOrder({ orderId, status: newStatus }))
    .unwrap()
    .then(() => {
      dispatch(fetchAllOrders(status));
    })
    .catch((err: Error) => alert("Failed to update order status: " + err.message));
    ;
  };

  useEffect(() => {
      dispatch(fetchAllOrders(type)); // Replace 'completed' with your desired status
  }, [type]);


  const filteredItems = useMemo(() => {
    return orders.filter((item) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        item.user?.username.toLowerCase().includes(searchLower) || // Username
        item.shippingDetails?.address?.toLowerCase().includes(searchLower)
      );
    });
  }, [orders, searchQuery]);

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredItems.slice(start, end);
  }, [filteredItems, currentPage, itemsPerPage]);


  if (status === "loading") {
    return <div>Loading....</div>;
  }

  if (status === "failed") {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="overflow-x-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">{type} List</h2>
        <div className="flex items-center space-x-4">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
             <Input
               type="search"
               placeholder="Search orders"
               className="w-64 pl-10 bg-gray-50"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)} />
         </div>
          {/* Rows Per Page Dropdown */}
          <div>
            <label htmlFor="rowsPerPage" className="mr-2 text-sm">Rows per page:</label>
            <select
              id="rowsPerPage"
              value={itemsPerPage}
              onChange={handleRowsPerPageChange}
              className="p-2 border border-gray-300 rounded-md"
            >
              {rowsOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <table className="w-full text-left table-auto border-collapse border border-gray-200">
        <thead className="bg-gray-100">
          <tr>
          <th className="px-4 py-2 border border-gray-300">Order Id</th>
            <th className="px-4 py-2 border border-gray-300">Date</th>
            <th className="px-4 py-2 border border-gray-300">Customer Name</th>
            <th className="px-4 py-2 border border-gray-300">Address</th>
            <th className="px-4 py-2 border border-gray-300">Contact</th>
            <th className="px-4 py-2 border border-gray-300">Status</th>
            <th className="px-4 py-2 border border-gray-300">Total($)</th>
            <th className="px-4 py-2 border border-gray-300"> </th>
            <th className="px-4 py-2 border border-gray-300">
        
            </th>
          </tr>
        </thead>
        <tbody>
          {!paginatedItems || paginatedItems.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center py-4">
                No orders found.
              </td>
            </tr>
          ) : (
            filteredItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">{item.id}</td>
                <td className="px-4 py-2 border border-gray-300">
                  {new Date().toLocaleDateString()}
                </td>
                <td className="px-4 py-2 border border-gray-300">{item.user?.username}</td>
                <td className="px-4 py-2 border border-gray-300">{item?.shippingDetails?.address}</td>
                <td className="px-4 py-2 border border-gray-300">
                  {item?.shippingDetails?.contactNumber}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                <span  className={`px-2 py-1 text-xs rounded-lg ${
                      item.status === 'New'
                      ? "bg-blue-100 text-blue-700" // Blue for "New"
                      : item.status === 'On delivery'
                      ? "bg-yellow-100 text-yellow-700" // Yellow for "On delivery"
                      : item.status === 'Completed'
                      ? "bg-green-100 text-green-700" // Green for "Completed"
                      : item.status === 'Canceled'
                      ? "bg-red-100 text-red-700" // Red for "Canceled"
                     : "bg-gray-100 text-gray-700" // Default for unknown statuses
                     }`}>
                    {item.status}
                </span>
                </td>
                <td className="px-4 py-2 border border-gray-300">{item?.priceDetails?.totalPrice}</td>
                <td className="px-4 py-2 border border-gray-300">
                <button
                          onClick={() => {
                          }}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <Eye size={20} />
                        </button>
                </td>
                <td className="px-4 py-2 border border-gray-300">
                {
    (item.status === 'Completed' || item.status === 'Canceled') 
      ? <div></div>
      : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-between">
              {item.status}
              <ChevronDown className="h-4 w-4 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-white rounded-[6px]">
            {["New", "On delivery", "Completed", "Canceled"].map((status) => (
              <DropdownMenuItem 
                key={status}
                onClick={() => handleStatusUpdate(item.id!, status)}
              >
                {status}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )
  }
                </td>
              </tr>
            ))
          )}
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
                      className={`px-4 py-2 rounded ${currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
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
  );
}
