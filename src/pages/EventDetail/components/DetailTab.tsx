import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Tab } from '@rneui/themed';

interface DetailTabProps {
  index: number;
  onChange: (index: number) => void;
}

const DetailTab: React.FC<DetailTabProps> = ({ index, onChange }) => {
  const activeColor = '#AECB4F';
  const inactiveColor = '#8C8C8C';
  
  return (
    <Tab 
      value={index} 
      onChange={(e) => onChange(e)} 
      style={styles.tabContainer} 
      indicatorStyle={{ backgroundColor: activeColor }}
    >
      <Tab.Item
        style={styles.tabItem}
        title={
          <View style={styles.tabTitleContainer}>
            <Image
              source={
                index === 0
                  ? require('../../../assets/icons/active_detail.png')
                  : require('../../../assets/icons/detail.png')
              }
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabItemTitle,
              { color: index === 0 ? activeColor : inactiveColor }
            ]}>
              Details
            </Text>
          </View>
        }
      />
      <Tab.Item
        style={styles.tabItem}
        title={
          <View style={styles.tabTitleContainer}>
            <Image
              source={
                index === 1
                  ? require('../../../assets/icons/active_participants.png')
                  : require('../../../assets/icons/participants.png')
              }
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabItemTitle,
              { color: index === 1 ? activeColor : inactiveColor }
            ]}>
              Participants
            </Text>
          </View>
        }
      />
      <Tab.Item
        style={styles.tabItem}
        title={
          <View style={styles.tabTitleContainer}>
            <Image
              source={
                index === 2
                  ? require('../../../assets/icons/active_comments.png')
                  : require('../../../assets/icons/comments.png')
              }
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabItemTitle,
              { color: index === 2 ? activeColor : inactiveColor }
            ]}>
             Comments
            </Text>
          </View>
        }
      />
    </Tab>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    height: 50,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  tabItem: {
    // Tab item styles
  },
  tabTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    width: 20,
    height: 20,
    marginRight: 6,
  },
  tabItemTitle: {
    fontSize: 12,
  },
});

export default DetailTab;

