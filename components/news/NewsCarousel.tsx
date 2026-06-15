import { View, StyleSheet, Dimensions } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Image } from 'expo-image';

const { width: screenWidth } = Dimensions.get('window');

interface CarouselItem {
  id: number;
  image: string;
}

interface NewsCarouselProps {
  items: CarouselItem[];
}

export default function NewsCarousel({ items }: NewsCarouselProps) {
  return (
    <View style={styles.container}>
      <Carousel
        loop
        width={screenWidth}
        height={200}
        autoPlay={true}
        data={items}
        scrollAnimationDuration={1000}
        renderItem={({ item }) => (
          <Image
            source={item.image}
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
