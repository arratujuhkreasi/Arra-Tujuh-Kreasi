"use client";

import React from "react";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight, Search } from "lucide-react";

const blogPosts = [
  {
    id: "1",
    title: "Cara Meningkatkan Konversi E-commerce dengan AI",
    excerpt: "Pelajari bagaimana memanfaatkan AI untuk meningkatkan conversion rate toko online Anda hingga 40% dalam 30 hari.",
    author: "Tim ARRA TUJUH KREASI",
    date: "2026-03-15",
    readTime: "8 min read",
    category: "E-commerce",
    image: "/images/blog/ai-ecommerce.jpg",
    featured: true,
  },
  {
    id: "2",
    title: "Panduan Lengkap Memilih Software ERP untuk UMKM",
    excerpt: "Tips praktis memilih sistem ERP yang tepat untuk bisnis UMKM Anda, dari fitur hingga budget yang perlu dipertimbangkan.",
    author: "Andi Pratama",
    date: "2026-03-12",
    readTime: "12 min read",
    category: "Enterprise",
    image: "/images/blog/erp-guide.jpg",
    featured: true,
  },
  {
    id: "3",
    title: "5 Tools AI yang Wajib Dimiliki Developer di 2026",
    excerpt: "Daftar tools AI terbaru yang akan meningkatkan produktivitas Anda sebagai developer di tahun 2026.",
    author: "Sarah Wijaya",
    date: "2026-03-10",
    readTime: "6 min read",
    category: "AI Developer",
    image: "/images/blog/ai-tools.jpg",
    featured: false,
  },
  {
    id: "4",
    title: "Strategi Marketing Automation untuk Online Shop",
    excerpt: "Otomatisasi marketing yang efektif untuk meningkatkan repeat order dan customer lifetime value.",
    author: "Budi Santoso",
    date: "2026-03-08",
    readTime: "10 min read",
    category: "Marketing",
    image: "/images/blog/marketing-auto.jpg",
    featured: false,
  },
  {
    id: "5",
    title: "Integrasi Payment Gateway: Panduan untuk Developer",
    excerpt: "Tutorial lengkap mengintegrasikan berbagai payment gateway Indonesia ke aplikasi Anda.",
    author: "Tim ARRA TUJUH KREASI",
    date: "2026-03-05",
    readTime: "15 min read",
    category: "Tutorial",
    image: "/images/blog/payment-gateway.jpg",
    featured: false,
  },
  {
    id: "6",
    title: "Trend Digitalisasi Bisnis di Indonesia 2026",
    excerpt: "Laporan lengkap tentang trend transformasi digital yang akan mendominasi bisnis Indonesia di tahun 2026.",
    author: "Rina Kusuma",
    date: "2026-03-01",
    readTime: "9 min read",
    category: "Insight",
    image: "/images/blog/digital-trend.jpg",
    featured: false,
  },
];

const categories = [
  { name: "Semua", count: 24 },
  { name: "E-commerce", count: 8 },
  { name: "Enterprise", count: 5 },
  { name: "AI Developer", count: 6 },
  { name: "Marketing", count: 4 },
  { name: "Tutorial", count: 7 },
  { name: "Insight", count: 3 },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold mb-4">Resource Center</h1>
            <p className="text-lg text-muted-foreground mb-6">
              Artikel, tutorial, dan insight untuk membantu bisnis Anda berkembang
            </p>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Cari artikel..."
                className="w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured Posts */}
            <div>
              <h2 className="text-xl font-bold mb-4">Featured Articles</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {blogPosts
                  .filter((post) => post.featured)
                  .map((post) => (
                    <article
                      key={post.id}
                      className="bg-white dark:bg-slate-800 rounded-xl border overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="aspect-video bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                        <span className="text-sm text-muted-foreground">
                          Featured Image
                        </span>
                      </div>
                      <div className="p-4">
                        <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded-full mb-2">
                          {post.category}
                        </span>
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {new Date(post.date).toLocaleDateString("id-ID", {
                                day: "numeric",
                                month: "short",
                              })}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {post.readTime}
                            </span>
                          </div>
                          <Link
                            href={`/blog/${post.id}`}
                            className="text-primary hover:underline text-sm font-medium flex items-center"
                          >
                            Baca
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
              </div>
            </div>

            {/* All Posts */}
            <div>
              <h2 className="text-xl font-bold mb-4">Latest Articles</h2>
              <div className="space-y-4">
                {blogPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white dark:bg-slate-800 rounded-xl border p-4 flex gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className="w-32 h-24 bg-slate-100 dark:bg-slate-700 rounded-lg flex-shrink-0 flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">Image</span>
                    </div>
                    <div className="flex-1">
                      <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded-full mb-2">
                        {post.category}
                      </span>
                      <h3 className="font-semibold mb-1 line-clamp-1">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center">
                          <User className="w-3 h-3 mr-1" />
                          {post.author}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(post.date).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Categories */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
              <h3 className="font-semibold mb-4">Kategori</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.name}>
                    <Link
                      href={`/blog?category=${category.name}`}
                      className="flex items-center justify-between text-sm hover:text-primary transition-colors"
                    >
                      <span>{category.name}</span>
                      <span className="text-xs text-muted-foreground bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">
                        {category.count}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white">
              <h3 className="font-semibold mb-2">Subscribe Newsletter</h3>
              <p className="text-sm text-white/80 mb-4">
                Dapatkan artikel terbaru langsung ke inbox Anda
              </p>
              <form className="space-y-2">
                <input
                  type="email"
                  placeholder="Email Anda"
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-white text-primary rounded-lg font-medium hover:bg-white/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Popular Tags */}
            <div className="bg-white dark:bg-slate-800 rounded-xl border p-6">
              <h3 className="font-semibold mb-4">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {["AI", "E-commerce", "SaaS", "Marketing", "Tutorial", "ERP", "CRM", "Automation"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-xs hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
