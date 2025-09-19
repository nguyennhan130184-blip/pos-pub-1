import { useState, useMemo } from 'react';
import { MenuItem } from '../types';

export const useSearch = (items: MenuItem[]) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) {
      return items;
    }

    const searchLower = searchTerm.toLowerCase().trim();
    
    return items.filter(item => 
      item.name.toLowerCase().includes(searchLower) ||
      (item.description && item.description.toLowerCase().includes(searchLower))
    );
  }, [items, searchTerm]);

  const filteredByCategory = useMemo(() => {
    return {
      drinks: filteredItems.filter(item => item.category === 'drinks'),
      food: filteredItems.filter(item => item.category === 'food'),
      snacks: filteredItems.filter(item => item.category === 'snacks')
    };
  }, [filteredItems]);

  return {
    searchTerm,
    setSearchTerm,
    filteredItems,
    filteredByCategory,
    hasResults: filteredItems.length > 0,
    totalResults: filteredItems.length
  };
};