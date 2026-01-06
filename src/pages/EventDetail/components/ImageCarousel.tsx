import React from 'react';
import {
  View,
  ScrollView,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// react native 只支持https图片，所以需要将http转为https
const secureUrl = (url: string | undefined): string => {
  if (!url) return '';
  // 如果已经是 https 就直接返回
  if (url.startsWith('https://')) return url;
  // 将 http 转为 https
  return url.replace('http://', 'https://');
};

interface ImageCarouselProps {
  images: string[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.carousel}
      contentContainerStyle={styles.carouselContent}
    >
      {images.map((imageUrl, index) => (
        <Image
          key={index}
          source={{ uri: secureUrl(imageUrl) }}
          style={styles.image}
          resizeMode="cover"
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  carousel: {
    width: SCREEN_WIDTH,
    marginBottom: 10,
  },
  carouselContent: {
    alignItems: 'center',
  },
  image: {
    height: 100,
    width:180,
    borderRadius: 12,
  },
});

export default ImageCarousel;

