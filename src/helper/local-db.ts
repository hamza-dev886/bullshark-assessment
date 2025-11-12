const FAVORITES_KEY = 'favorite-items';

export function getFavoriteItems(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error('Error reading favorites from localStorage:', error);
    return [];
  }
}

export function addFavoriteItem(itemId: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  
  try {
    const favorites = getFavoriteItems();
    
    if (!favorites.includes(itemId)) {
      favorites.push(itemId);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }
  } catch (error) {
    console.error('Error adding favorite to localStorage:', error);
  }
}

export function removeFavoriteItem(itemId: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  
  try {
    const favorites = getFavoriteItems();
    const updatedFavorites = favorites.filter(id => id !== itemId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
  } catch (error) {
    console.error('Error removing favorite from localStorage:', error);
  }
}

export function toggleFavoriteItem(itemId: string): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  
  const favorites = getFavoriteItems();
  const isFavorite = favorites.includes(itemId);
  
  if (isFavorite) {
    removeFavoriteItem(itemId);
    return false;
  } else {
    addFavoriteItem(itemId);
    return true;
  }
}

export function isFavoriteItem(itemId: string): boolean {
  const favorites = getFavoriteItems();
  return favorites.includes(itemId);
}

