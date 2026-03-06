"use client";

import { useState } from "react";
import Link from "next/link";

interface Order {
  id: string;
  date: string;
  total: number;
  status: "pending" | "onway" | "delivered" | "cancelled";
  items: number;
}

export default function OrdersPage() {
  const [orders] = useState<Order[]>([
    {
      id: "ORD-001",
      date: "2024-03-15",
      total: 42.97,
      status: "delivered",
      items: 3,
    },
    {
      id: "ORD-002",
      date: "2024-03-10",
      total: 28.50,
      status: "onway",
      items: 2,
    },
    {
      id: "ORD-003",
      date: "2024-03-05",
      total: 65.25,
      status: "pending",
      items: 4,
    },
    {
      id: "ORD-004",
      date: "2024-02-28",
      total: 19.99,
      status: "delivered",
      items: 1,
    },
  ]);

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "onway":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return "Delivered";
      case "onway":
        return "On the way";
      case "pending":
        return "Processing";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
            <p className="text-gray-600 mt-2">
              Track and manage your dry fruit orders
            </p>
          </div>
          <Link
            href="/products"
            className="mt-4 md:mt-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all"
          >
            Continue Shopping
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">
              No orders yet
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              You haven&apos;t placed any orders yet. Start shopping to discover
              our premium selection of dry fruits!
            </p>
            <Link
              href="/products"
              className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 px-8 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-4 px-6 text-left text-gray-700 font-semibold">
                      Order ID
                    </th>
                    <th className="py-4 px-6 text-left text-gray-700 font-semibold">
                      Date
                    </th>
                    <th className="py-4 px-6 text-left text-gray-700 font-semibold">
                      Items
                    </th>
                    <th className="py-4 px-6 text-left text-gray-700 font-semibold">
                      Total
                    </th>
                    <th className="py-4 px-6 text-left text-gray-700 font-semibold">
                      Status
                    </th>
                    <th className="py-4 px-6 text-left text-gray-700 font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <span className="font-semibold text-gray-800">
                          {order.id}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {new Date(order.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {order.items} item{order.items !== 1 ? "s" : ""}
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-bold text-amber-700">
                          ${order.total.toFixed(2)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusText(order.status)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex space-x-2">
                          <Link
                            href={`/orders/${order.id}`}
                            className="text-amber-600 hover:text-amber-700 font-medium text-sm"
                          >
                            View Details
                          </Link>
                          {order.status === "pending" && (
                            <button className="text-red-500 hover:text-red-700 font-medium text-sm">
                              Cancel
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-2">Need Help?</h3>
            <p className="mb-4 opacity-90">
              Have questions about your order or need assistance?
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-amber-600 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Contact Support
            </Link>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Return Policy
            </h3>
            <p className="text-gray-600 mb-4">
              30-day return policy on all products. Contact us for returns or
              exchanges.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Shipping Info
            </h3>
            <p className="text-gray-600">
              Free shipping on orders above $50. Standard delivery takes 2-3
              business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}