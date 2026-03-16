"use client";

import React from "react";
import { useApp } from "@/contexts/AppContext";
import { Building2, Cpu, ShoppingCart, Package, Layers } from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "Semua", icon: Layers },
  { id: "enterprise", label: "Enterprise", icon: Building2 },
  { id: "ai-developer", label: "AI Developer", icon: Cpu },
  { id: "ecommerce", label: "E-commerce", icon: ShoppingCart },
  { id: "digital-product", label: "Digital Product", icon: Package },
  { id: "saas", label: "SaaS", icon: Layers },
];

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const { userType } = useApp();

  // Filter categories based on user type
  const getFilteredCategories = () => {
    if (!userType) return categories;
    
    const typeToCategory: Record<string, string[]> = {
      company: ["enterprise", "saas"],
      "ai-engineer": ["ai-developer", "digital-product"],
      "shop-owner": ["ecommerce", "saas", "digital-product"],
    };

    const allowedCategories = typeToCategory[userType] || [];
    return categories.filter(
      (cat) => cat.id === "all" || allowedCategories.includes(cat.id)
    );
  };

  const filteredCategories = getFilteredCategories();

  return (
    <div className="flex flex-wrap gap-2">
      {filteredCategories.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
