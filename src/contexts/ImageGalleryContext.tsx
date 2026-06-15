import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ArticleImage } from '@/src/types/article';

interface ImageGalleryState {
  images: ArticleImage[];
  activeIndex: number | null;
  openGallery: (index: number) => void;
  closeGallery: () => void;
}

const ImageGalleryContext = createContext<ImageGalleryState | null>(null);

export function ImageGalleryProvider({ images, children }: { images: ArticleImage[]; children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const openGallery = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const closeGallery = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <ImageGalleryContext.Provider value={{ images, activeIndex, openGallery, closeGallery }}>
      {children}
    </ImageGalleryContext.Provider>
  );
}

export function useImageGallery(): ImageGalleryState {
  const ctx = useContext(ImageGalleryContext);
  if (!ctx) {
    throw new Error('useImageGallery must be used within an ImageGalleryProvider');
  }
  return ctx;
}
