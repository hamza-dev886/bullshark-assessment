"use client";

import { useEffect, useState, useRef } from "react";

interface SortingDropdownProps {
  value: string;
  onChange: (sortOption: string) => void;
}

type SortOption = {
  value: string;
  label: string;
};

const sortOptions: SortOption[] = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-asc", label: "Rating: Low to High" },
  { value: "rating-desc", label: "Rating: High to Low" },
];

export default function SortingDropdown({ value, onChange }: SortingDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (sortValue: string) => {
    onChange(sortValue);
    setIsOpen(false);
  };

  const getButtonText = () => {
    const selected = sortOptions.find((option) => option.value === value);
    return selected ? selected.label : "Sort By";
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-gray-900 w-[150px] justify-between truncate bg-white hover:bg-neutral-50 border border-neutral-300 focus:ring-4 focus:outline-none focus:ring-neutral-400 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center"
        type="button"
      >
        <div className="truncate">{getButtonText()}</div>
        <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-2 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 border border-neutral-200">
          <ul className="py-2 text-sm text-gray-700">
            {sortOptions.map((option) => (
              <li key={option.value}>
                <button onClick={() => handleSelect(option.value)} className="block w-full text-left px-4 py-2 hover:bg-neutral-50 text-neutral-800">
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
