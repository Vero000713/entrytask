import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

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

interface WhenSectionProps {
  begin_time?: string;
  end_time?: string;
}

const WhenSection: React.FC<WhenSectionProps> = ({ begin_time, end_time }) => {
  if (!begin_time) {
    return null;
  }

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionBar} />
        <Text style={styles.sectionTitle}>When</Text>
      </View>
      <View style={styles.whenContent}>
        <View style={styles.timesContainer}>
          {begin_time && (
            <View style={styles.timeItem}>
              <Image 
                source={require('../../../assets/icons/rightArrow.png')} 
                style={styles.dateArrow}
              />
              <View style={styles.timeItemContent}>
                <Text style={styles.dateText}>{formatDate(begin_time)}</Text>
                <Text style={styles.timeText}>{formatTime(begin_time)}</Text>
              </View>
            </View>
          )}
          {end_time && end_time !== begin_time && (
            <View style={styles.timeItem}>
              <Image 
                source={require('../../../assets/icons/leftArrow.png')} 
                style={styles.dateArrow}
              />
              <View style={styles.timeItemContent}>
                <Text style={styles.dateText}>{formatDate(end_time)}</Text>
                <Text style={styles.timeText}>{formatTime(end_time)}</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    marginBottom: 20,
  },
});

export default WhenSection;

