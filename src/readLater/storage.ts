import AsyncStorage from '@react-native-async-storage/async-storage';
import { ReadLaterItem } from './types';

const STORAGE_KEY = '@read_later_items';

export async function loadReadLaterItems(): Promise<Record<number, ReadLaterItem>> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : {};
  } catch {
    return {};
  }
}

export async function saveReadLaterItems(items: Record<number, ReadLaterItem>): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // silent fail — best-effort persistence
  }
}
