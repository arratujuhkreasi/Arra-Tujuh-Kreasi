"use client";

import React, { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Calendar,
  Download,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", revenue: 156000000, orders: 412, customers: 489 },
  { month: "Feb", revenue: 189000000, orders: 523, customers: 534 },
  { month: "Mar", revenue: 207000000, orders: 612, customers: 567 },
];

const categoryPerformance = [
  { category: "Enterprise", revenue: 245000000, orders: 156, growth: 18.5 },
  { category: "AI Developer", revenue: 189000000, orders: 312, growth: 25.3 },
  { category: "E-commerce", revenue: 156000000, orders: 423, growth: 12.8 },
  { category: "Digital Product", revenue: 78000000, orders: 234, growth: 8.2 },
  { category: "SaaS", revenue: 134000000, orders: 189, growth: 15.6 },
];

const paymentMethodStats = [
  { method: "QRIS", count: 456, percentage: 42 },
  { method: "Virtual Account", count: 312, percentage: 29 },
  { method: "E-Wallet", count: 245, percentage: 23 },
  { method: "Direct Transfer", count: 67, percentage: 6 },
];

export default function AdminAnalyticsPage() {
  const [dateRange, setDateRange] = useState("30");

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Analytics</h1>
            <p className="text-muted-foreground">
              Analisis performa bisnis Anda
            </p>
          </div>
          <div className="flex gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="7">7 Hari Terakhir</option>
              <option value="30">30 Hari Terakhir</option>
              <option value="90">90 Hari Terakhir</option>
              <option value="365">1 Tahun Terakhir</option>
            </select>
            <button className="flex items-center px-4 py-2 border rounded-lg hover:bg-accent text-sm font-medium">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-green-600 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +32.5%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="text-2xl font-bold">Rp 552.000.000</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-green-600 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +28.3%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Total Orders</p>
            <p className="text-2xl font-bold">1,547</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-green-600 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +15.9%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Total Customers</p>
            <p className="text-2xl font-bold">567</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-green-600 flex items-center">
                <TrendingUp className="w-4 h-4 mr-1" />
                +5.2%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Avg. Order Value</p>
            <p className="text-2xl font-bold">Rp 357.000</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
            <h2 className="font-semibold mb-6">Revenue Trend</h2>
            <div className="space-y-4">
              {monthlyData.map((data) => (
                <div key={data.month}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{data.month}</span>
                    <span className="text-sm font-bold">
                      Rp {(data.revenue / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <div className="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                      style={{
                        width: `${(data.revenue / 250000000) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Performance */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
            <h2 className="font-semibold mb-6">Performance by Category</h2>
            <div className="space-y-4">
              {categoryPerformance.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{cat.category}</span>
                    <span className="text-sm text-green-600">
                      +{cat.growth}%
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        style={{
                          width: `${(cat.revenue / 300000000) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-20 text-right">
                      Rp {(cat.revenue / 1000000).toFixed(1)}M
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
          <h2 className="font-semibold mb-6">Payment Methods</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paymentMethodStats.map((method) => (
              <div key={method.method} className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="16"
                      fill="none"
                      className="text-slate-100 dark:text-slate-700"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray={`${(method.percentage / 100) * 251.2} 251.2`}
                      className="text-primary"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{method.percentage}%</span>
                  </div>
                </div>
                <p className="font-medium">{method.method}</p>
                <p className="text-sm text-muted-foreground">{method.count} transactions</p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Segmentation */}
        <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
          <h2 className="font-semibold mb-6">Customer Segmentation</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <p className="text-3xl font-bold text-blue-600">234</p>
              <p className="text-sm font-medium mt-1">Perusahaan</p>
              <p className="text-xs text-muted-foreground mt-1">41.3%</p>
            </div>
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
              <p className="text-3xl font-bold text-purple-600">189</p>
              <p className="text-sm font-medium mt-1">AI Engineer</p>
              <p className="text-xs text-muted-foreground mt-1">33.3%</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
              <p className="text-3xl font-bold text-green-600">144</p>
              <p className="text-sm font-medium mt-1">Pemilik Toko</p>
              <p className="text-xs text-muted-foreground mt-1">25.4%</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
