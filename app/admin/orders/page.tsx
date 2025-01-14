"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/store/store";
import { fetchAllCarts } from "@/app/store/cartSlice";
import AllOrders from "./tab/all/page";


export default function AdminOrders() {

  const [activeTab, setActiveTab] = useState("All");


  const renderTabContent = () => {
    return <AllOrders type={activeTab} />;
  };

  return (
    <div className="p-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { title: "Total Revenue", value: "$712,241", change: "4.7%", positive: true },
          { title: "Total Customers", value: "4,213", change: "3.2%", positive: true },
          { title: "Total Transactions", value: "563", change: "1.3%", positive: false },
          { title: "Total Products", value: "882", change: "1.2%", positive: true },
        ].map((card, index) => (
          <div key={index} className="p-4 bg-white rounded-[6px]">
            <h3 className="text-sm font-medium text-gray-600">{card.title}</h3>
            <div className="mt-2 text-2xl font-bold text-gray-800">{card.value}</div>
            <div
              className={`mt-1 text-sm ${
                card.positive ? "text-green-500" : "text-red-500"
              }`}
            >
              {card.change} from last week
            </div>
          </div>
        ))}
      </div>
      {/* Tabs */}
      <div className="flex space-x-4 mb-6">
        {["All", "New","On delivery", "Completed", "Canceled", ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-[6px] ${
              activeTab === tab
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Render the content of the active tab */}
      <div className="bg-white p-4 rounded-[6px] ">{renderTabContent()}</div>
    </div>
  );
}
