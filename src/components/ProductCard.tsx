"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/types";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Clock, Zap, ArrowRight } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import { formatPrice } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useApp();

  const categoryLabels: Record<string, string> = {
    enterprise: "Enterprise",
    "ai-developer": "AI Developer",
    ecommerce: "E-commerce",
    "digital-product": "Digital Product",
    saas: "SaaS",
  };

  const categoryGradients: Record<string, string> = {
    enterprise: "from-blue-500 to-blue-600",
    "ai-developer": "from-purple-500 to-purple-600",
    ecommerce: "from-green-500 to-green-600",
    "digital-product": "from-orange-500 to-orange-600",
    saas: "from-pink-500 to-pink-600",
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-card rounded-2xl border overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
    >
      {/* Image Section */}
      <Link href={`/products/${product.id}`}>
        <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 relative overflow-hidden">
          {/* Animated Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${categoryGradients[product.category] || categoryGradients.enterprise} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
          
          {/* Placeholder Image */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-600 dark:to-slate-700 flex items-center justify-center"
            >
              <ShoppingCart className="w-8 h-8 text-slate-400" />
            </motion.div>
          </div>

          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {product.isSubscription && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
              >
                <Clock className="w-3 h-3 mr-1" />
                Subscription
              </motion.span>
            )}
            {product.originalPrice && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg"
              >
                <Zap className="w-3 h-3 mr-1" />
                Diskon
              </motion.span>
            )}
          </div>

          {/* Quick Add Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAddToCart}
              className="px-6 py-3 bg-white text-foreground rounded-xl font-medium shadow-lg flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Quick Add
            </motion.button>
          </motion.div>
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-5">
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${categoryGradients[product.category] || categoryGradients.enterprise} text-white mb-3`}>
            {categoryLabels[product.category] || product.category}
          </span>
        </motion.div>

        {/* Title */}
        <Link href={`/products/${product.id}`}>
          <motion.h3
            whileHover={{ x: 4 }}
            className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors"
          >
            {product.title}
          </motion.h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center mb-4"
          >
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Star
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating!)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-300 dark:text-slate-600"
                    }`}
                  />
                </motion.div>
              ))}
            </div>
            <span className="text-sm text-muted-foreground ml-2">
              {product.rating} ({product.reviews} reviews)
            </span>
          </motion.div>
        )}

        {/* Features Preview */}
        {product.features && product.features.length > 0 && (
          <ul className="mb-4 space-y-1.5">
            {product.features.slice(0, 3).map((feature, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="text-xs text-muted-foreground flex items-center"
              >
                <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                {feature}
              </motion.li>
            ))}
          </ul>
        )}

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <div className="flex items-center gap-2">
              <motion.span
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="text-xl font-bold text-primary"
              >
                {formatPrice(product.price)}
              </motion.span>
              {product.originalPrice && (
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-sm text-muted-foreground line-through"
                >
                  {formatPrice(product.originalPrice)}
                </motion.span>
              )}
            </div>
            {product.isSubscription && (
              <p className="text-xs text-muted-foreground mt-0.5">
                per {product.subscriptionPeriod === "monthly" ? "bulan" : "tahun"}
              </p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="p-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
