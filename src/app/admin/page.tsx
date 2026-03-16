"use client";

import React from "react";
import AdminLayout from "@/components/AdminLayout";
import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Download,
  BarChart3,
  Settings,
} from "lucide-react";

const stats = [
  {
    name: "Total Pendapatan",
    value: "Rp 125.500.000",
    change: "+12.5%",
    isPositive: true,
    icon: DollarSign,
    gradient: "from-green-500 to-emerald-600",
  },
  {
    name: "Total Pesanan",
    value: "1,234",
    change: "+8.2%",
    isPositive: true,
    icon: ShoppingCart,
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    name: "Total Pelanggan",
    value: "567",
    change: "+15.3%",
    isPositive: true,
    icon: Users,
    gradient: "from-purple-500 to-pink-600",
  },
  {
    name: "Total Produk",
    value: "45",
    change: "+3",
    isPositive: true,
    icon: Package,
    gradient: "from-orange-500 to-red-600",
  },
];

const recentOrders = [
  {
    id: "#ORD-001",
    customer: "PT Teknologi Maju",
    product: "Enterprise ERP System",
    amount: "Rp 15.000.000",
    status: "success",
    date: "2026-03-16",
  },
  {
    id: "#ORD-002",
    customer: "Budi Santoso",
    product: "AI API Gateway",
    amount: "Rp 2.500.000",
    status: "success",
    date: "2026-03-16",
  },
  {
    id: "#ORD-003",
    customer: "Toko Online Jaya",
    product: "Marketing Automation",
    amount: "Rp 3.000.000",
    status: "pending",
    date: "2026-03-15",
  },
  {
    id: "#ORD-004",
    customer: "CV Digital Solutions",
    product: "CRM Pro",
    amount: "Rp 5.000.000",
    status: "success",
    date: "2026-03-15",
  },
  {
    id: "#ORD-005",
    customer: "Andi Wijaya",
    product: "UI Kit Dashboard",
    amount: "Rp 750.000",
    status: "pending",
    date: "2026-03-14",
  },
];

const topProducts = [
  { name: "AI API Gateway", sales: 234, revenue: "Rp 58.500.000" },
  { name: "Marketing Automation", sales: 203, revenue: "Rp 60.900.000" },
  { name: "Enterprise ERP System", sales: 124, revenue: "Rp 186.000.000" },
  { name: "Multi-Channel Inventory", sales: 312, revenue: "Rp 46.800.000" },
  { name: "CRM Pro", sales: 89, revenue: "Rp 44.500.000" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Page Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Ringkasan performa bisnis Anda
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 text-sm font-medium"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </motion.button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.name}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-card rounded-2xl border p-6 hover:shadow-xl transition-all duration-300 overflow-hidden relative group"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                <div className="flex items-center justify-between relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div
                    className={`flex items-center text-sm font-medium ${
                      stat.isPositive ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {stat.isPositive ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4 relative z-10">
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                  <motion.p
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="text-2xl font-bold mt-1"
                  >
                    {stat.value}
                  </motion.p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Charts and Tables */}
        <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <motion.div
            whileHover={{ y: -2 }}
            className="bg-card rounded-2xl border overflow-hidden"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="font-semibold">Pesanan Terbaru</h2>
              <a
                href="/admin/orders"
                className="text-sm text-primary hover:underline flex items-center"
              >
                Lihat Semua
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 dark:bg-slate-900/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Order ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {recentOrders.map((order, index) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.01 }}
                      className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                      <td className="px-6 py-4 text-sm">{order.customer}</td>
                      <td className="px-6 py-4 text-sm">{order.amount}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === "success"
                              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                              : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          }`}
                        >
                          {order.status === "success" ? "✓ Sukses" : "⏳ Pending"}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Top Products */}
          <motion.div
            whileHover={{ y: -2 }}
            className="bg-card rounded-2xl border overflow-hidden"
          >
            <div className="p-6 border-b">
              <h2 className="font-semibold">Produk Terlaris</h2>
            </div>
            <div className="p-6 space-y-4">
              {topProducts.map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      className={`w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-sm font-medium text-white shadow-lg`}
                    >
                      {index + 1}
                    </motion.div>
                    <div>
                      <p className="font-medium text-sm group-hover:text-primary transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {product.sales} terjual
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-medium">{product.revenue}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="bg-card rounded-2xl border p-6">
          <h2 className="font-semibold mb-4">Aksi Cepat</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Package, label: "Tambah Produk", desc: "Produk baru ke katalog", href: "/admin/products/new" },
              { icon: Users, label: "AI Assistant", desc: "Tanya tentang data", href: "/admin/ai-assistant" },
              { icon: BarChart3, label: "Lihat Analytics", desc: "Analisis performa", href: "/admin/analytics" },
              { icon: Settings, label: "Pengaturan", desc: "Konfigurasi sistem", href: "/admin/settings" },
            ].map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.a
                  key={action.label}
                  href={action.href}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="p-4 border rounded-xl hover:bg-accent hover:shadow-lg transition-all duration-300 group"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center mb-3 shadow-lg group-hover:shadow-xl"
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>
                  <p className="font-medium text-sm">{action.label}</p>
                  <p className="text-xs text-muted-foreground">{action.desc}</p>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </AdminLayout>
  );
}
