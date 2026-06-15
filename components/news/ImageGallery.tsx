import { Modal, View, Text, Pressable, StyleSheet, Dimensions } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useImageGallery } from '@/src/contexts/ImageGalleryContext';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function ImageGallery() {
  const { images, activeIndex, closeGallery } = useImageGallery();
  const isOpen = activeIndex !== null;

  if (!isOpen) return null;

  return (
    <Modal visible={isOpen} transparent animationType="fade" onRequestClose={closeGallery}>
      <View style={styles.overlay}>
        <View style={styles.header}>
          <Text style={styles.counter}>
            {(activeIndex ?? 0) + 1} / {images.length}
          </Text>
          <Pressable style={styles.closeButton} onPress={closeGallery} hitSlop={12}>
            <Ionicons name="close" size={28} color="#fff" />
          </Pressable>
        </View>

        <View style={styles.carouselContainer}>
          <Carousel
            loop
            width={screenWidth}
            height={screenHeight}
            defaultIndex={activeIndex}
            data={images}
            scrollAnimationDuration={250}
            renderItem={({ item, index }) => (
              <Pressable style={styles.imagePage} onPress={closeGallery}>
                <Image
                  source={item.url}
                  style={styles.fullImage}
                  contentFit="contain"
                  accessibilityLabel={item.alt ?? `Image ${index + 1}`}
                />
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  counter: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  carouselContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  imagePage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: screenWidth,
    height: screenHeight * 0.75,
  },
});
