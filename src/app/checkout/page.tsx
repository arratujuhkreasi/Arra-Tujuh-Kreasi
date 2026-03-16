"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/contexts/AppContext";
import { formatPrice } from "@/lib/products";
import { CheckCircle, CreditCard, Building, Smartphone } from "lucide-react";

const paymentMethods = [
  {
    id: "qris",
    name: "QRIS",
    description: "Scan QR code dengan aplikasi e-wallet apapun",
    icon: CreditCard,
    fee: 0,
  },
  {
    id: "virtual-account",
    name: "Virtual Account",
    description: "Transfer bank otomatis dengan virtual account",
    icon: Building,
    fee: 4000,
    banks: ["BCA", "Mandiri", "BNI", "BRI", "Permata"],
  },
  {
    id: "e-wallet",
    name: "E-Wallet",
    description: "Bayar dengan GoPay, OVO, Dana, atau ShopeePay",
    icon: Smartphone,
    fee: 0,
    wallets: ["GoPay", "OVO", "Dana", "ShopeePay"],
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useApp();
  const [selectedPayment, setSelectedPayment] = useState<string>("qris");
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    notes: "",
  });

  const subtotal = cartTotal;
  const tax = subtotal * 0.11;
  const paymentFee = paymentMethods.find((p) => p.id === selectedPayment)?.fee || 0;
  const total = subtotal + tax + paymentFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
  };

  if (cart.length === 0 && !orderComplete) {
    router.push("/cart");
    return null;
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="max-w-md w-full mx-4 text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Pembayaran Berhasil!</h1>
          <p className="text-muted-foreground mb-8">
            Terima kasih atas pesanan Anda. Produk digital telah dikirim ke email Anda.
          </p>
          <div className="bg-white dark:bg-slate-800 rounded-lg border p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-2">Nomor Pesanan</p>
            <p className="font-mono font-bold">#ORD-{Date.now().toString().slice(-8)}</p>
          </div>
          <button
            onClick={() => router.push("/products")}
            className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Kembali Belanja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
                <h2 className="text-xl font-bold mb-6">Informasi Kontak</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Nomor Telepon
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+62 812 3456 7890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Perusahaan (Opsional)
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="PT Contoh Perusahaan"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
                <h2 className="text-xl font-bold mb-6">Metode Pembayaran</h2>
                <div className="space-y-4">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const isSelected = selectedPayment === method.id;

                    return (
                      <label
                        key={method.id}
                        className={`block p-4 border rounded-xl cursor-pointer transition-all ${
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "hover:border-primary/50"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={isSelected}
                            onChange={(e) => setSelectedPayment(e.target.value)}
                            className="mt-1"
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <Icon className="w-5 h-5" />
                              <span className="font-semibold">{method.name}</span>
                              {method.fee === 0 && (
                                <span className="text-xs text-green-600 bg-green-100 dark:bg-green-900 px-2 py-0.5 rounded-full">
                                  Gratis
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {method.description}
                            </p>
                            {method.fee > 0 && (
                              <p className="text-xs text-muted-foreground mt-1">
                                Biaya admin: {formatPrice(method.fee)}
                              </p>
                            )}
                            {method.banks && (
                              <div className="flex gap-2 mt-2 flex-wrap">
                                {method.banks.map((bank) => (
                                  <span
                                    key={bank}
                                    className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded"
                                  >
                                    {bank}
                                  </span>
                                ))}
                              </div>
                            )}
                            {method.wallets && (
                              <div className="flex gap-2 mt-2 flex-wrap">
                                {method.wallets.map((wallet) => (
                                  <span
                                    key={wallet}
                                    className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded"
                                  >
                                    {wallet}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
                <h2 className="text-xl font-bold mb-6">Catatan Pesanan</h2>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tambahkan catatan khusus untuk pesanan Anda (opsional)"
                />
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-800 rounded-xl border p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6">Ringkasan Pesanan</h2>

                {/* Cart Items */}
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex gap-3">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded flex-shrink-0 flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">Img</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.product.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} x {formatPrice(item.product.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Pajak (11%)</span>
                    <span className="font-medium">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Biaya Pembayaran</span>
                    <span className="font-medium">
                      {paymentFee === 0 ? "Gratis" : formatPrice(paymentFee)}
                    </span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-lg text-primary">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full mt-6 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? "Memproses..." : `Bayar ${formatPrice(total)}`}
                </button>

                <p className="text-xs text-muted-foreground mt-4 text-center">
                  Dengan melanjutkan, Anda menyetujui Syarat & Ketentuan kami
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
