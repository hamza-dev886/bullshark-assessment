import { NextResponse } from 'next/server';
import items from '../../../data/items.json';

export async function GET(request: Request) {
    const categories = Array.from(new Set(items.map(item => item.category)));
    return NextResponse.json(categories);
}