import { useContext } from 'react';
import { ReadLaterContext } from './ReadLaterContext';

export function useReadLater() {
  const context = useContext(ReadLaterContext);
  if (!context) {
    throw new Error('useReadLater must be used within a ReadLaterProvider');
  }
  return context;
}
