import React from "react";
import { categories } from "@/app/data";
import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

const CategoryFilter = ({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() => onCategoryChange(null)}
        variant={selectedCategory === null ? "default" : "outline"}
        className="transition-all duration-200 hover:scale-105"
      >
        All Places
      </Button>
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? "default" : "outline"}
          onClick={() => onCategoryChange(category.id)}
          className="transition-all duration-200 hover:scale-105"
        >
          <span className="mr-2">{category.icon}</span>
          {category.name}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;
