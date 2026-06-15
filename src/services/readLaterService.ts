import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReadLaterItem } from '../types/readLater';

const STORAGE_KEY = '@readLaterItems';

export const readLaterService = {
  async loadItems(): Promise<ReadLaterItem[]> {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (!json) return [];
      return JSON.parse(json) as ReadLaterItem[];
    } catch {
      return [];
    }
  },

  async saveItems(items: ReadLaterItem[]): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  },

  async clearAll(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  },
};
