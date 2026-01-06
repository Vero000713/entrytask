import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

interface WhereSectionProps {
  location?: string;
  location_detail?: string;
}

const WhereSection: React.FC<WhereSectionProps> = ({ location, location_detail }) => {
  if (!location && !location_detail) {
    return null;
  }

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionBar} />
        <Text style={styles.sectionTitle}>Where</Text>
      </View>
      <View style={styles.whereContent}>
        {location && (
          <Text style={styles.locationName}>{location}</Text>
        )}
        {location_detail && (
          <Text style={styles.locationDetail}>{location_detail}</Text>
        )}
      </View>
      <View style={styles.whereMap}>
        <Image 
          source={require('../../../assets/images/map.png')} 
          style={styles.mapImage}
        />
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
    height: 100,
  },
});

export default WhereSection;

