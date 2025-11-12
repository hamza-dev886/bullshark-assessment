import { NextResponse } from "next/server";
import items from "../../../data/items.json";

interface Item {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  [key: string]: string | number; // For dynamic sorting
}

interface PaginationParams {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

interface ApiResponse {
  items: Item[];
  pagination: PaginationParams;
}

const typedItems = items as Item[];

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

export async function GET(request: Request): Promise<NextResponse<ApiResponse | { error: string }>> {
  try {
    const { searchParams } = new URL(request.url);
    const nameFilter = searchParams.get("name")?.trim();
    const categoriesFilter = searchParams.get("category")?.trim();
    const sortFilter = searchParams.get("sort")?.trim();
    const page = parseInt(searchParams.get("page") || DEFAULT_PAGE.toString());
    const limit = parseInt(searchParams.get("limit") || DEFAULT_LIMIT.toString());

    if (isNaN(limit) || limit < 1 || limit > MAX_LIMIT) {
      return NextResponse.json(
        { error: `Invalid limit. Must be between 1 and ${MAX_LIMIT}` },
        { status: 400 }
      );
    }

    let filteredItems = [...items];

    if (nameFilter && nameFilter.length > 0) {
      filteredItems = filteredItems.filter((item) =>
        item.name.toLowerCase().includes(nameFilter.toLowerCase())
      );
    }

    if (categoriesFilter && categoriesFilter.length > 0) {
      const categoriesArray = categoriesFilter.split(",");
      filteredItems = filteredItems.filter((item) => categoriesArray.includes(item.category));
    }

    if (sortFilter && sortFilter.length > 0) {
      const [key, order] = sortFilter.split("-");
      filteredItems = filteredItems.sort((a, b) => {
        if (order === "asc") {
          return a[key as keyof typeof a] > b[key as keyof typeof b] ? 1 : -1;
        } else {
          return a[key as keyof typeof a] < b[key as keyof typeof b] ? 1 : -1;
        }
      });
    }

    const totalItems = filteredItems.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedItems = filteredItems.slice(startIndex, endIndex);

    return NextResponse.json({
      items: paginatedItems,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
      },
    });
  } catch (error) {
    console.log("Error in GET /api/items:", error);
    return NextResponse.json(
      {
        items: [],
        pagination: {
          page: 1,
          limit: 10,
          totalItems: 0,
          totalPages: 0,
        },
      },
      { status: 500 }
    );
  }
}
