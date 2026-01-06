import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import ImageCarousel from './ImageCarousel';
import WhenSection from './WhenSection';
import WhereSection from './WhereSection';
import { secureUrl } from '../../../utils/formats';

interface DetailViewProps {
  event: {
    description?: string;
    begin_time?: string;
    end_time?: string;
    location?: string;
    location_detail?: string;
    images?: string[];
  };
}

const DetailView: React.FC<DetailViewProps> = ({ event }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const MAX_DESCRIPTION_LENGTH = 300; // 最大显示长度

  const description = event.description || '';
  const shouldShowViewAll = description.length > MAX_DESCRIPTION_LENGTH;
  const displayDescription = isExpanded
    ? description
    : description.substring(0, MAX_DESCRIPTION_LENGTH);

  // 处理图片 URL，将 http 转为 https
  const processedImages = (event.images || []).map(url => secureUrl(url));

  return (
    <View style={styles.container}>
        <ImageCarousel images={processedImages} />
      {/* Description Section */}
      <View style={styles.descriptionSection}>
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>{displayDescription}</Text>
          {shouldShowViewAll && !isExpanded && (
            <>
              <View style={styles.fadeOverlay}>
                <View style={styles.fadeLayer1} />
                <View style={styles.fadeLayer2} />
                <View style={styles.fadeLayer3} />
                <View style={styles.fadeLayer4} />
              </View>
              <TouchableOpacity
                onPress={() => setIsExpanded(true)}
                style={styles.viewAllButton}
              >
                <Text style={styles.viewAllText}>VIEW ALL</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      {/* When Section */}
      <WhenSection 
        begin_time={event.begin_time}
        end_time={event.end_time}
      />

      {/* Where Section */}
      <WhereSection 
        location={event.location}
        location_detail={event.location_detail}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  descriptionSection: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    paddingBottom: 10,
  },
  descriptionContainer: {
    position: 'relative',
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#333',
  },
  fadeOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 44, // 大约两行的高度
    overflow: 'hidden',
  },
  fadeLayer1: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  fadeLayer2: {
    position: 'absolute',
    bottom: 11,
    left: 0,
    right: 0,
    height: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  fadeLayer3: {
    position: 'absolute',
    bottom: 22,
    left: 0,
    right: 0,
    height: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  fadeLayer4: {
    position: 'absolute',
    bottom: 33,
    left: 0,
    right: 0,
    height: 11,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  viewAllButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#D5EF7F',
    borderRadius: 20,
  },
  viewAllText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
});

export default DetailView;

