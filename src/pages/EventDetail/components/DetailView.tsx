import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import ImageCarousel from './ImageCarousel';
import { secureUrl } from '../../../utils/formats';
// 格式化日期为 "15 April 2015" 格式
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.toLocaleString('en-US', { month: 'long' });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

// 格式化时间为 "8:30 am" 格式
const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'pm' : 'am';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes} ${ampm}`;
};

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
      {event.begin_time && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionBar} />
            <Text style={styles.sectionTitle}>When</Text>
          </View>
          <View style={styles.whenContent}>
            <View style={styles.timesContainer}>
              {event.begin_time && (
                <View style={styles.timeItem}>
                  <Image 
                    source={require('../../../assets/icons/rightArrow.png')} 
                    style={styles.dateArrow}
                  />
                  <View style={styles.timeItemContent}>
                    <Text style={styles.dateText}>{formatDate(event.begin_time)}</Text>
                    <Text style={styles.timeText}>{formatTime(event.begin_time)}</Text>
                  </View>
                </View>
              )}
              {event.end_time && event.end_time !== event.begin_time && (
                <View style={styles.timeItem}>
                  <Image 
                    source={require('../../../assets/icons/leftArrow.png')} 
                    style={styles.dateArrow}
                  />
                  <View style={styles.timeItemContent}>
                    <Text style={styles.dateText}>{formatDate(event.end_time)}</Text>
                    <Text style={styles.timeText}>{formatTime(event.end_time)}</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        </View>
      )}

      {/* Where Section */}
      {(event.location || event.location_detail) && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionBar} />
            <Text style={styles.sectionTitle}>Where</Text>
          </View>
          <View style={styles.whereContent}>
            {event.location && (
              <Text style={styles.locationName}>{event.location}</Text>
            )}
            {event.location_detail && (
              <Text style={styles.locationDetail}>{event.location_detail}</Text>
            )}
          </View>
          <View style={styles.whereMap}>
            <Image 
              source={require('../../../assets/images/map.png')} 
              style={styles.mapImage}
            />
          </View>
        </View>
      )}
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
  section: {
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    paddingBottom: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionBar: {
    width: 4,
    height: 20,
    backgroundColor: '#8560A9',
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8560A9',
  },
  whenContent: {
    paddingLeft: 16,
  },
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    minWidth: 150,
  },
  dateArrow: {
    width: 16,
    height: 16,
    tintColor: '#AECB4F',
    marginRight: 12,
    marginTop: 2,
  },
  timeItemContent: {
    flex: 1,
  },
  dateText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  timeText: {
    fontSize: 24,
    color: '#AECB4F',
    fontWeight: '600',
    marginBottom:20
  },
  whereContent: {
    paddingLeft: 16,
  },
  locationName: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 8,
  },
  locationDetail: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  whereMap: {
    marginTop: 10,
    alignItems: 'center',
  },
  mapImage: {
    width: '95%',
    height:100
  },
});

export default DetailView;

