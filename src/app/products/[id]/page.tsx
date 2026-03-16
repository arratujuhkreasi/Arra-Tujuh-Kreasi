"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProductById, formatPrice } from "@/lib/products";
import { useApp } from "@/contexts/AppContext";
import {
  Star,
  ShoppingCart,
  CheckCircle,
  ChevronRight,
  Truck,
  Shield,
  Headphones,
  Clock,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);

  const product = getProductById(params.id as string);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Produk Tidak Ditemukan</h1>
          <Link
            href="/products"
            className="text-primary hover:underline"
          >
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/cart");
  };

  const categoryLabels: Record<string, string> = {
    enterprise: "Enterprise",
    "ai-developer": "AI Developer",
    ecommerce: "E-commerce",
    "digital-product": "Digital Product",
    saas: "SaaS",
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-slate-800 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/products" className="hover:text-foreground">
              Products
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-foreground">{product.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="aspect-square bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-xl flex items-center justify-center">
            <span className="text-slate-400">Product Image</span>
          </div>

          {/* Product Info */}
          <div>
            {/* Category Badge */}
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary mb-4">
              {categoryLabels[product.category] || product.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating!)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-slate-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              {product.isSubscription && (
                <p className="text-sm text-muted-foreground mt-1">
                  per {product.subscriptionPeriod === "monthly" ? "bulan" : "tahun"}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-muted-foreground mb-6">{product.description}</p>

            {/* Quantity */}
            {!product.isSubscription && (
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Features */}
            {product.features && (
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Fitur Utama</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border">
            <Truck className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Instant Delivery</h3>
            <p className="text-sm text-muted-foreground">
              Produk digital dikirim otomatis ke email setelah pembayaran
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border">
            <Shield className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Secure Payment</h3>
            <p className="text-sm text-muted-foreground">
              Pembayaran aman dengan QRIS, Virtual Account, dan e-Wallet
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-slate-800 rounded-xl border">
            <Headphones className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">24/7 Support</h3>
            <p className="text-sm text-muted-foreground">
              Tim support siap membantu kapanpun Anda butuhkan
            </p>
          </div>
        </div>

        {/* Subscription Info */}
        {product.isSubscription && (
          <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-xl">
            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Subscription Details</h3>
                <p className="text-sm text-muted-foreground">
                  Langganan ini diperbarui otomatis setiap {product.subscriptionPeriod === "monthly" ? "bulan" : "tahun"}. 
                  Anda dapat membatalkan kapan saja. Termasuk update gratis dan support prioritas.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
