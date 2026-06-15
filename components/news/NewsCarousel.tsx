import { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Image } from 'expo-image';
import { newsService } from '@/src/services/newsService';

const { width: screenWidth } = Dimensions.get('window');

export default function NewsCarousel() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    newsService.getNewsList(undefined, 1, 3).then((res) => {
      if (!cancelled) setImages(res.items.map((item) => item.image));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (images.length === 0) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <Carousel
        loop
        width={screenWidth}
        height={200}
        autoPlay
        data={images}
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image source={item} style={styles.carouselImage} contentFit="cover" />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
  },
  carouselImage: {
    width: '100%',
    height: 200,
  },
});
