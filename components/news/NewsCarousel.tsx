import { View, StyleSheet, Dimensions } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Image } from 'expo-image';
import { CarouselItem } from '@/src/services/newsService';

const { width: screenWidth } = Dimensions.get('window');

export default function NewsCarousel() {
  const carouselItems: CarouselItem[] = [
    { id: 1, images: ['https://picsum.photos/800/400'] },
    { id: 2, images: ['https://picsum.photos/800/400'] },
    { id: 3, images: ['https://picsum.photos/800/400'] },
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
            source={item.images[0]}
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
