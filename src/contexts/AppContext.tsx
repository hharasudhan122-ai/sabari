import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Quote, quotes as initialQuotes } from '../data/quotes';

interface AppContextType {
  favorites: number[];
  toggleFavorite: (quoteId: number) => void;
  isFavorite: (quoteId: number) => boolean;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  currentQuoteIndex: number;
  setCurrentQuoteIndex: (index: number) => void;
  filteredQuotes: Quote[];
  setFilteredQuotes: (quotes: Quote[]) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  isPreloading: boolean;
  setIsPreloading: (loading: boolean) => void;
  showRandomQuote: () => Quote | null;
  displayedQuotes: Quote[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const FAVORITES_STORAGE_KEY = 'inspirational-quotes-favorites';

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [filteredQuotes, setFilteredQuotes] = useState<Quote[]>(initialQuotes);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isPreloading, setIsPreloading] = useState(true);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch {
        console.error('Failed to parse favorites from localStorage');
      }
    }
  }, []);

  // Save favorites to localStorage when changed
  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // Filter quotes based on search and category
  useEffect(() => {
    let result = [...initialQuotes];

    if (selectedCategory) {
      result = result.filter(q => q.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        q =>
          q.text.toLowerCase().includes(query) ||
          q.author.toLowerCase().includes(query)
      );
    }

    setFilteredQuotes(result);
  }, [searchQuery, selectedCategory]);

  const toggleFavorite = useCallback((quoteId: number) => {
    setFavorites(prev =>
      prev.includes(quoteId)
        ? prev.filter(id => id !== quoteId)
        : [...prev, quoteId]
    );
  }, []);

  const isFavorite = useCallback(
    (quoteId: number) => favorites.includes(quoteId),
    [favorites]
  );

  const showRandomQuote = useCallback((): Quote | null => {
    if (filteredQuotes.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    setCurrentQuoteIndex(randomIndex);
    return filteredQuotes[randomIndex];
  }, [filteredQuotes]);

  // Get displayed quotes (if showing favorites, filter those)
  const displayedQuotes = selectedCategory === 'favorites'
    ? initialQuotes.filter(q => favorites.includes(q.id))
    : filteredQuotes;

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        scrollProgress,
        setScrollProgress,
        currentQuoteIndex,
        setCurrentQuoteIndex,
        filteredQuotes,
        setFilteredQuotes,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        isPreloading,
        setIsPreloading,
        showRandomQuote,
        displayedQuotes,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
