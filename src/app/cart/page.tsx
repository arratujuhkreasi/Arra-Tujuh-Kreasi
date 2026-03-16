"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/contexts/AppContext";
import { formatPrice } from "@/lib/products";
import { Minus, Plus, Trash2, ShoppingCart as CartIcon, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useApp();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <CartIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Keranjang Kosong</h1>
          <p className="text-muted-foreground mb-6">
            Belum ada produk di keranjang Anda
          </p>
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Belanja Sekarang
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Keranjang Belanja</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item.product.id}
                className="bg-white dark:bg-slate-800 rounded-xl border p-4 flex gap-4"
              >
                {/* Product Image */}
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-700 rounded-lg flex-shrink-0 flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">Image</span>
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <Link
                    href={`/products/${item.product.id}`}
                    className="font-semibold hover:text-primary transition-colors"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {item.product.description}
                  </p>

                  {item.product.isSubscription && (
                    <span className="inline-block mt-2 px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {item.product.subscriptionPeriod === "monthly" ? "Monthly" : "Yearly"} Subscription
                    </span>
                  )}

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="w-8 h-8 border rounded flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="w-8 h-8 border rounded flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="ml-auto text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="text-right">
                  <p className="font-bold text-lg text-primary">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(item.product.price)} x {item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-xl border p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Ringkasan Pesanan</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Diskon</span>
                  <span className="font-medium text-green-600">Rp 0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Pajak (11%)</span>
                  <span className="font-medium">
                    {formatPrice(cartTotal * 0.11)}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-lg text-primary">
                    {formatPrice(cartTotal * 1.11)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-muted-foreground mb-6">
                Termasuk PPN 11% sesuai ketentuan yang berlaku
              </p>

              <Link
                href="/checkout"
                className="w-full flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                Lanjut ke Checkout
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>

              <Link
                href="/products"
                className="block text-center mt-4 text-sm text-primary hover:underline"
              >
                Lanjut Belanja
              </Link>

              {/* Cart Stats */}
              <div className="mt-6 pt-6 border-t text-sm text-muted-foreground">
                <p>Total item: {cartCount} produk</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
