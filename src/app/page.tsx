"use client";

import { useEffect, useState, useMemo } from "react";
import CategoriesDropdown from "@/components/categories-dropdown";
import SortingDropdown from "@/components/sorting-dropdown";
import ItemCard from "@/components/item-card";
import FavoriteToggle from "@/components/favorite-toggle";
import { getFavoriteItems, toggleFavoriteItem } from "@/helper/local-db";

interface Item {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
}

interface PaginationData {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

const ITEMS_PER_PAGE = 10;
const DEBOUNCE_DELAY = 300;

export default function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);
  const [filters, setFilters] = useState({
    category: [] as string[],
    sorting: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 10,
    totalItems: 0,
    totalPages: 0,
  });

  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedFavorites = getFavoriteItems();
    setFavorites(new Set(savedFavorites));
  }, []);

  const toggleFavorite = (itemId: number) => {
    toggleFavoriteItem(itemId.toString());
    const updatedFavorites = getFavoriteItems();
    setFavorites(new Set(updatedFavorites));
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setCurrentPage(1);
    }, DEBOUNCE_DELAY);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters.category, filters.sorting]);

  useEffect(() => {
    let cancelled = false;

    const fetchItems = async () => {
      setIsLoading(true);
      try {
        const url = new URL("/api/items", window.location.origin);

        if (debouncedQuery) {
          url.searchParams.append("name", debouncedQuery);
        }

        if (filters.category.length > 0) {
          url.searchParams.append("category", filters.category.join(","));
        }

        if (filters.sorting) {
          url.searchParams.append("sort", filters.sorting);
        }

        url.searchParams.append("page", currentPage.toString());
        url.searchParams.append("limit", ITEMS_PER_PAGE.toString());

        const response = await fetch(url.toString());

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (!cancelled) {
          setItems(data.items || []);
          setPagination(data.pagination || { page: 1, limit: 10, totalItems: 0, totalPages: 0 });
        }
      } catch (error) {
        console.error("Failed to fetch items:", error);
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchItems();

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, filters, currentPage]);

  const displayedItems = useMemo(
    () => showFavoritesOnly 
      ? items.filter((item: Item) => favorites.has(item.id.toString())) 
      : items,
    [showFavoritesOnly, items, favorites]
  );

  return (
    <div className="p-8 bg-neutral-50 min-h-screen text-gray-900">
      <h1 className="text-3xl font-bold text-center text-neutral-700">Items List</h1>

      <div className="flex justify-center mt-6">
        <input
          type="text"
          placeholder="Search items by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search items"
          className="w-full max-w-md px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent"
        />
      </div>

      <div className="flex justify-center gap-2 mt-4">
        <CategoriesDropdown value={filters.category} onChange={(categories) => setFilters({ ...filters, category: categories })} />
        <SortingDropdown value={filters.sorting} onChange={(sorting) => setFilters({ ...filters, sorting })} />
      </div>

      <div className="flex justify-center mt-4">
        <FavoriteToggle checked={showFavoritesOnly} onChange={setShowFavoritesOnly} />
      </div>

      {isLoading && <p className="text-center mt-8">Loading...</p>}
      {!isLoading && displayedItems.length === 0 && (
        <p className="text-neutral-500 text-center mt-8">
          {showFavoritesOnly ? "No favorite items found." : "No items found."}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-center mt-8">
        {!isLoading && displayedItems.map((item: Item) => (
          <ItemCard
            key={item.id}
            item={item}
            isFavorite={favorites.has(item.id.toString())}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {!showFavoritesOnly && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))} disabled={currentPage === 1} className="px-4 py-2 bg-neutral-700 text-white rounded-lg disabled:bg-neutral-300 disabled:cursor-not-allowed hover:bg-neutral-800 transition">
            Previous
          </button>

          <span className="text-neutral-700">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(pagination.totalPages, prev + 1))}
            disabled={currentPage === pagination.totalPages}
            className="px-4 py-2 bg-neutral-700 text-white rounded-lg disabled:bg-neutral-300 disabled:cursor-not-allowed hover:bg-neutral-800 transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
