"use client";

import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllOrders, updateOrder } from "@/app/store/orderSlice";
import { RootState, AppDispatch } from "@/app/store/store";
import { Eye, ChevronDown, Search, X, StickyNoteIcon as Note, User, Package, CreditCard } from "lucide-react"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import { toast } from 'sonner';
import { formatPrice } from '@/lib/format';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OrderDetail } from "@/app/store/checkoutSlice";

interface OrderProps {
  type?: string;
}

export default function AllOrders({ type = "All" }: OrderProps) {
  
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
  const [selectedOrder, setSelectedOrder] = useState<OrderDetail>({});

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>("")
  const [note, setNote] = useState("")

  const handlePageChange = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRowsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleStatusUpdate = (orderId: string, newStatus: string) => {
    dispatch(updateOrder({ orderId, status: newStatus }))
      .unwrap()
      .then(() => {
        toast.success(`Order status updated to ${newStatus}`);
        dispatch(fetchAllOrders(type));
      })
      .catch((err: Error) => toast.error("Failed to update order status: " + err.message));
  };

  const handleSaveNote = () => {
    toast.success("Order note saved");
    setNote("");
  };

  useEffect(() => {
    setCurrentPage(1);
    dispatch(fetchAllOrders(type));
  }, [type, dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const filteredItems = useMemo(() => {
    const safeOrders = Array.isArray(orders) ? orders : [];
    return safeOrders.filter((item) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        !searchLower ||
        item.user?.username?.toLowerCase().includes(searchLower) ||
        item.cart?.user?.username?.toLowerCase().includes(searchLower) ||
        item.shippingDetails?.address?.toLowerCase().includes(searchLower)
      );
    });
  }, [orders, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));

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
            <th className="px-4 py-2 border border-gray-300">Total (Rs.)</th>
            <th className="px-4 py-2 border border-gray-300"> </th>
            <th className="px-4 py-2 border border-gray-300">
        
            </th>
          </tr>
        </thead>
        <tbody>
          {!paginatedItems || paginatedItems.length === 0 ? (
            <tr>
              <td colSpan={9} className="text-center py-4">
                No orders found.
              </td>
            </tr>
          ) : (
            paginatedItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border border-gray-300">{item.id}</td>
                <td className="px-4 py-2 border border-gray-300">
                  {new Date().toLocaleDateString()}
                </td>
                <td className="px-4 py-2 border border-gray-300">{item.cart?.user?.username}</td>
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
                <td className="px-4 py-2 border border-gray-300 tabular-nums">{formatPrice(item?.priceDetails?.totalPrice)}</td>
                <td className="px-4 py-2 border border-gray-300">
                <button
                     onClick={() => { setSelectedOrder(item!); setIsDrawerOpen(true); }}
                     className="text-brand-navy hover:text-brand-vermilion">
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

        {isDrawerOpen && (
          <div className="fixed top-0 right-0 w-[800px] h-full bg-white shadow-lg border-l p-6 overflow-y-auto">
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>
            {selectedOrder && (
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="text-lg font-medium">#{selectedOrder.id}</p>
                  <p className="text-sm text-gray-400">
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <div className="mt-2">
                  <div className="py-2">
                <span  className={`px-2 py-1 text-xs rounded-lg ${
                      selectedOrder.status === 'New'
                      ? "bg-blue-100 text-blue-700" // Blue for "New"
                      : selectedOrder.status === 'On delivery'
                      ? "bg-yellow-100 text-yellow-700" // Yellow for "On delivery"
                      : selectedOrder.status === 'Completed'
                      ? "bg-green-100 text-green-700" // Green for "Completed"
                      : selectedOrder.status === 'Canceled'
                      ? "bg-red-100 text-red-700" // Red for "Canceled"
                     : "bg-gray-100 text-gray-700" // Default for unknown statuses
                     }`}>
                    {selectedOrder.status}
                </span>
                </div>
                  </div>
                </div>

                <div className="flex h-full">
  <div className="flex-1 border-t border-gray-200 pt-4">
    <div className="flex items-center mb-2">
      <div className="bg-[#FF7F6A] p-3 h-11 w-11 rounded-[30px] mr-2">
      <User className="h-5 w-5 text-white"/>
      </div>
      <h3 className="text-lg font-medium">Customer</h3>
    </div>
    <p className="text-gray-600">{selectedOrder.cart?.user?.username}</p>
    <p className="text-gray-600">{selectedOrder.cart?.user?.email}</p>
    <p className="text-gray-600">{selectedOrder.shippingDetails?.contactNumber}</p>
  </div>
  <div className="flex-1 border-t border-gray-200 pt-4">
    <div className="flex items-center mb-2">
    <div className="bg-[green] p-3 h-11 w-11 rounded-[30px] mr-2">
      <Package className="h-5 w-5 text-white mr-2" />
      </div>
      <h3 className="text-lg font-medium">Order Info</h3>
    </div>
    <p className="text-gray-600">Shipping: Next express</p>
    <p className="text-gray-600">Payment method: Stripe</p>
    <p className="text-gray-600">Status: {selectedOrder.status}</p>
  </div>
</div>

<div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center mb-2">
                  <div className="bg-brand-navy p-3 h-11 w-11 rounded-full mr-2">
                    <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="text-lg font-medium">Payment Info</h3>
                  </div>
                  <p className="text-gray-600">Master Card **** **** 8765</p>
                  <p className="text-gray-600">Business name: {selectedOrder.user?.username}</p>
                  <p className="text-gray-600">{selectedOrder.shippingDetails?.contactNumber}</p>
                </div>
        <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center mb-2">
                    <Note className="h-5 w-5 text-brand-vermilion mr-2" />
                    <h3 className="text-lg font-medium">Notes</h3>
                  </div>
                  <textarea
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-vermilion"
                    placeholder="Type some note..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={4}
                  />
                  <Button
                    onClick={handleSaveNote}
                    className="mt-2 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white font-semibold py-2 px-4 rounded-lg"
                  >
                    Save
                  </Button>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-lg font-medium mb-2">Products</h3>
                  <table className="w-full border-collapse border border-gray-200">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 border border-gray-300">Name</th>
                        <th className="px-4 py-2 border border-gray-300">Unit Price</th>
                        <th className="px-4 py-2 border border-gray-300">Quantity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(selectedOrder?.cart?.items || []).map((item, index) => (
                        <tr key={index}>
                          <td className="px-4 py-2 border border-gray-300 flex items-center">
                            <Image
                              src={item.product?.image || "/placeholder.svg"}
                              width={20}
                              height={20}
                              alt={item.product.name}
                              className="mr-2"
                            />
                            {item.product.id}
                          </td>
                          <td className="px-4 py-2 border border-gray-300 tabular-nums">{formatPrice(item.product.price)}</td>
                          <td className="px-4 py-2 border border-gray-300">{item.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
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
                      className={`px-4 py-2 rounded-lg ${currentPage === index + 1 ? 'bg-brand-navy text-white' : 'bg-slate-200 text-brand-navy'}`}>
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
