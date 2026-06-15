import { View, StyleSheet, Dimensions } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Image } from 'expo-image';
import type { ArticleImage } from '@/src/types/article';

const { width: screenWidth } = Dimensions.get('window');

export default function NewsCarousel() {
  const carouselItems: ArticleImage[] = [
    { url: 'https://picsum.photos/800/400' },
    { url: 'https://picsum.photos/800/400' },
    { url: 'https://picsum.photos/800/400' },
  ];

  return (
    <View style={styles.container}>
      <Carousel
        loop
        width={screenWidth}
        height={200}
        autoPlay={true}
        data={carouselItems}
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image
            source={item.url}
            style={styles.carouselImage}
            contentFit="cover"
          />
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
