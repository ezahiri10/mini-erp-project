"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  createdAt: string;
}

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const token = localStorage.getItem("clientToken");
      if (!token) {
        router.push("/client/login");
        return;
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${apiUrl}/client/products/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error("Failed to fetch product");

      const data = await response.json();
      setProduct(data.product);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type?.toLowerCase()) {
      case "insurance":
        return "bg-blue-600";
      case "service":
        return "bg-green-600";
      case "product":
        return "bg-purple-600";
      default:
        return "bg-gray-600";
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="text-center text-gray-400">Loading product details...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="py-8">
        <div className="mb-4 bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded">
          {error || "Product not found"}
        </div>
        <Link
          href="/client/products"
          className="text-blue-400 hover:text-blue-300"
        >
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8">
      {/* Back Button */}
      <Link
        href="/client/products"
        className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Products
      </Link>

      {/* Product Detail Card */}
      <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32 flex items-center justify-center">
          <svg
            className="w-20 h-20 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        </div>

        {/* Product Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-start mb-6 gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                {product.name}
              </h1>
              <span
                className={`inline-block px-3 py-1 rounded text-sm font-semibold text-white ${getTypeColor(
                  product.type
                )}`}
              >
                {product.type}
              </span>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-2xl sm:text-3xl font-bold text-green-400">
                {formatPrice(product.price)}
              </div>
              <div className="text-gray-500 text-sm mt-1">
                Added on {new Date(product.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-semibold text-white mb-3">Description</h2>
            <div className="bg-gray-900 rounded-lg p-4 sm:p-6 border border-gray-700">
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          </div>

          {/* Product Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="bg-gray-900 rounded-lg p-4 sm:p-6 border border-gray-700">
              <h3 className="text-sm font-semibold text-gray-400 mb-2">Product ID</h3>
              <p className="text-white font-mono">{product.id}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 sm:p-6 border border-gray-700">
              <h3 className="text-sm font-semibold text-gray-400 mb-2">Type</h3>
              <p className="text-white capitalize">{product.type}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 sm:p-6 border border-gray-700">
              <h3 className="text-sm font-semibold text-gray-400 mb-2">Price</h3>
              <p className="text-white text-xl font-bold">{formatPrice(product.price)}</p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 sm:p-6 border border-gray-700">
              <h3 className="text-sm font-semibold text-gray-400 mb-2">Created Date</h3>
              <p className="text-white">
                {new Date(product.createdAt).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm sm:text-base transition duration-200">
              Request Information
            </button>
            <button className="flex-1 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-sm sm:text-base transition duration-200">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
