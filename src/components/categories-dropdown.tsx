"use client";

import { useEffect, useState, useRef } from "react";

interface CategoriesDropdownProps {
  value: string[];
  onChange: (categories: string[]) => void;
}

export default function CategoriesDropdown({ value, onChange }: CategoriesDropdownProps) {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories");
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (category: string) => {
    if (category === "all") {
      onChange([]);
    } else {
      onChange([category]);
    }
    setIsOpen(false);
  };

  const getButtonText = () => {
    if (value.length === 0) return "All Categories";
    return value[0];
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={loading}
        className="text-gray-900 w-[200px] justify-between bg-white hover:bg-neutral-50 border border-neutral-300 focus:ring-4 focus:outline-none focus:ring-neutral-400 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center"
        type="button"
      >
        {loading ? "Loading..." : getButtonText()}
        <svg
          className="w-2.5 h-2.5 ms-3"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </button>

      {isOpen && !loading && (
        <div className="absolute z-10 mt-2 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 border border-neutral-200">
          <ul className="py-2 text-sm text-gray-700">
            <li>
              <button
                onClick={() => handleSelect("all")}
                className="block w-full text-left px-4 py-2 hover:bg-neutral-50 text-neutral-800"
              >
                All Categories
              </button>
            </li>
            {categories.map((category) => (
              <li key={category}>
                <button
                  onClick={() => handleSelect(category)}
                  className="block w-full text-left px-4 py-2 hover:bg-neutral-50 text-neutral-800"
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
