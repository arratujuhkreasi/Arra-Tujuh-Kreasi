"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  MessageSquare,
  BarChart3,
  Settings,
  Menu,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "AI Assistant",
    href: "/admin/ai-assistant",
    icon: Sparkles,
    highlight: true,
  },
  {
    name: "Produk",
    href: "/admin/products",
    icon: Package,
  },
  {
    name: "Pesanan",
    href: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    name: "Pelanggan",
    href: "/admin/customers",
    icon: Users,
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
    icon: BarChart3,
  },
  {
    name: "Pesan",
    href: "/admin/messages",
    icon: MessageSquare,
  },
  {
    name: "Pengaturan",
    href: "/admin/settings",
    icon: Settings,
  },
];

const sidebarVariants = {
  open: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
  closed: {
    x: "-100%",
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" as const },
  },
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Mobile Overlay */}
            <motion.aside
              initial="closed"
              animate="open"
              exit="closed"
              variants={sidebarVariants}
              className="fixed top-0 left-0 z-40 h-screen bg-card border-r w-64 shadow-xl"
            >
              <div className="h-full flex flex-col">
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b">
                  <Link href="/admin" className="flex items-center space-x-2">
                    <motion.div
                      whileHover={{ rotate: 180, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      className="w-8 h-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-sm">AT</span>
                    </motion.div>
                    <span className="font-bold text-sm bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                      Admin Panel
                    </span>
                  </Link>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="ml-auto lg:hidden p-2 hover:bg-accent rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                  {navigation.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative overflow-hidden ${
                            isActive
                              ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25"
                              : item.highlight
                              ? "bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-pink-500/10 text-primary border border-primary/20"
                              : "text-muted-foreground hover:bg-accent hover:text-foreground"
                          }`}
                        >
                          {isActive && (
                            <motion.div
                              layoutId="activeNav"
                              className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10"
                            />
                          )}
                          <Icon className={`w-5 h-5 mr-3 ${isActive ? "text-white" : ""}`} />
                          {item.name}
                          {item.highlight && (
                            <Sparkles className={`w-4 h-4 ml-auto ${isActive ? "text-white" : "text-primary"}`} />
                          )}
                          {!isActive && (
                            <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                {/* Back to Site */}
                <div className="p-3 border-t">
                  <Link
                    href="/"
                    className="flex items-center px-3 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                  >
                    <span>← Kembali ke Situs</span>
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className={`${isSidebarOpen ? "lg:ml-64" : ""} transition-all duration-300`}>
        {/* Top Bar */}
        <header className="h-16 bg-card/80 backdrop-blur-xl border-b sticky top-0 z-30">
          <div className="h-full flex items-center px-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-accent rounded-xl transition-colors"
            >
              <Menu className="w-5 h-5" />
            </motion.button>
            <div className="ml-auto flex items-center space-x-4">
              <span className="text-sm text-muted-foreground hidden sm:inline">
                Admin Dashboard
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
