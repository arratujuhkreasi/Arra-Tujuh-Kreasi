"use client";

import React, { useState, useRef, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { motion } from "framer-motion";
import { Send, Sparkles, BarChart3, Package, Users, DollarSign, TrendingUp, FileText } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const quickActions = [
  { label: "Pendapatan Minggu Ini", prompt: "Berapa pendapatan minggu ini?", icon: DollarSign },
  { label: "Produk Terlaris", prompt: "Produk mana yang paling laku?", icon: Package },
  { label: "Statistik Pelanggan", prompt: "Tampilkan statistik pelanggan", icon: Users },
  { label: "Grafik Penjualan", prompt: "Tampilkan grafik penjualan bulan ini", icon: BarChart3 },
  { label: "Trend Pertumbuhan", prompt: "Bagaimana trend pertumbuhan bisnis saya?", icon: TrendingUp },
  { label: "Buat Email Promo", prompt: "Buatkan draf email promo untuk pelanggan online shop", icon: FileText },
];

function getAIResponse(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  
  if (lowerPrompt.includes("pendapatan") || lowerPrompt.includes("revenue")) {
    return "## 💰 Pendapatan Minggu Ini\n\n**Total Pendapatan:** Rp 12.450.000\n**Pertumbuhan:** +15.3% dari minggu sebelumnya\n\n### Rincian:\n- Senin: Rp 1.200.000\n- Selasa: Rp 2.100.000\n- Rabu: Rp 1.800.000\n- Kamis: Rp 2.350.000\n- Jumat: Rp 2.500.000\n- Sabtu: Rp 1.800.000\n- Minggu: Rp 700.000";
  }
  if (lowerPrompt.includes("produk") || lowerPrompt.includes("terlaris")) {
    return "## 📦 Produk Terlaris\n\nBerikut adalah 5 produk dengan penjualan tertinggi minggu ini:\n\n1. **AI API Gateway** - 45 terjual\n2. **Marketing Automation** - 32 terjual\n3. **Multi-Channel Inventory** - 28 terjual\n4. **CRM Pro** - 15 terjual\n5. **UI Kit Dashboard** - 12 terjual";
  }
  if (lowerPrompt.includes("pelanggan") || lowerPrompt.includes("customer")) {
    return "## 👥 Statistik Pelanggan\n\n**Total Pelanggan:** 567\n**Pelanggan Baru (Minggu Ini):** 23\n**Customer Retention Rate:** 78.5%\n\n### Segmentasi:\n- Perusahaan: 234 (41.3%)\n- AI Engineer: 189 (33.3%)\n- Pemilik Toko Online: 144 (25.4%)";
  }
  if (lowerPrompt.includes("grafik") || lowerPrompt.includes("chart")) {
    return "## 📊 Grafik Penjualan Bulan Ini\n\n**Week 1:** Rp 45.000.000\n**Week 2:** Rp 52.000.000\n**Week 3:** Rp 48.000.000\n**Week 4:** Rp 62.000.000 (prediksi)\n\n**Total Bulan Ini:** Rp 207.000.000\n**Target:** Rp 200.000.000 ✅";
  }
  if (lowerPrompt.includes("trend") || lowerPrompt.includes("pertumbuhan")) {
    return "## 📈 Trend Pertumbuhan Bisnis\n\n### Overview 3 Bulan Terakhir:\n\n| Bulan | Revenue | Orders | Customers |\n|-------|---------|--------|----------|\n| Januari | Rp 156.000.000 | 412 | 489 |\n| Februari | Rp 189.000.000 | 523 | 534 |\n| Maret | Rp 207.000.000 | 612 | 567 |\n\n**Revenue Growth:** +32.7% (Jan → Mar)";
  }
  if (lowerPrompt.includes("email") || lowerPrompt.includes("promo")) {
    return "## 📧 Draft Email Promo\n\n**Subject:** 🎉 Spesial Maret! Diskon 30% untuk Semua Tools E-commerce\n\nHalo [Nama Pelanggan],\n\nKami dari ARRA TUJUH KREASI ingin mengucapkan terima kasih atas kepercayaan Anda.\n\n### 🔥 Diskon 30% untuk:\n- Multi-Channel Inventory Sync\n- Conversion Optimization Suite\n- Marketing Automation Platform\n\n**Periode Promo:** 16-31 Maret 2026\n**Kode Voucher:** ECOMMERCE30";
  }
  return "## 🤖 ARRA AI Assistant\n\nSaya siap membantu Anda mengelola bisnis ARRA TUJUH KREASI.\n\n### Saya dapat membantu:\n- 📊 Analytics: Laporan penjualan dan revenue\n- 📦 Inventory: Status stok dan restock\n- 👥 Customers: Data dan segmentasi pelanggan\n- 📧 Marketing: Draft email dan campaign ideas\n\nSilakan ajukan pertanyaan atau pilih aksi cepat!";
}

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "## 👋 Halo, Saya AI Assistant Anda!\n\nSaya siap membantu Anda mengelola **ARRA TUJUH KREASI** dengan lebih efisien.\n\n### Apa yang bisa saya bantu?\n- 📊 Performa penjualan dan revenue\n- 📦 Status produk dan inventory\n- 👥 Data pelanggan\n- 📧 Membuat konten marketing\n\nPilih **aksi cepat** di bawah untuk memulai!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getAIResponse(content),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const parseMarkdown = (text: string) => {
    return text
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
      .replace(/\n/gim, '<br/>');
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                AI Assistant
              </h1>
              <p className="text-muted-foreground">Asisten AI pribadi untuk operasional bisnis Anda</p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <p className="text-sm font-medium mb-3">Aksi Cepat:</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => sendMessage(action.prompt)}
                  className="inline-flex items-center px-4 py-2 bg-card border rounded-xl text-sm hover:border-primary hover:shadow-lg transition-all duration-300"
                >
                  <Icon className="w-4 h-4 mr-2 text-primary" />
                  {action.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border overflow-hidden shadow-xl"
        >
          {/* Messages */}
          <div className="h-96 lg:h-[500px] overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white"
                      : "bg-slate-100 dark:bg-slate-900"
                  }`}
                >
                  {message.role === "assistant" ? (
                    <div dangerouslySetInnerHTML={{ __html: parseMarkdown(message.content) }} />
                  ) : (
                    <p className="text-sm">{message.content}</p>
                  )}
                  <p className={`text-xs mt-2 ${message.role === "user" ? "text-white/70" : "text-muted-foreground"}`}>
                    {message.timestamp.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl px-4 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t p-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanyakan sesuatu tentang bisnis Anda..."
                className="flex-1 px-4 py-3 border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={!input.trim() || isTyping}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Info Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center text-sm text-muted-foreground"
        >
          AI Assistant dapat membuat kesalahan. Verifikasi informasi penting.
        </motion.p>
      </div>
    </AdminLayout>
  );
}
