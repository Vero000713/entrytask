import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Tab } from '@rneui/themed';

interface ProfileTabsProps {
  index: number;
  onChange: (index: number) => void;
  likesCount?: number;
  goingCount?: number;
  pastCount?: number;
}

const ProfileTabs: React.FC<ProfileTabsProps> = ({ 
  index, 
  onChange, 
  likesCount = 0, 
  goingCount = 0, 
  pastCount = 0 
}) => {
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
                  ? require('../../../assets/icons/active_like.png')
                  : require('../../../assets/icons/heart.png')
              }
              style={[
                { width: 16, height: 16, marginRight: 6 }
              ]}
            />
            <Text style={[
              styles.tabItemTitle,
              { color: index === 0 ? activeColor : inactiveColor }
            ]}>
              {likesCount} Likes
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
                  ? require('../../../assets/icons/fill_check.png')
                  : require('../../../assets/icons/me_check.png')
              }
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabItemTitle,
              { color: index === 1 ? activeColor : inactiveColor }
            ]}>
              {goingCount} Going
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
                  ? require('../../../assets/icons/active_footprint.png')
                  : require('../../../assets/icons/footprint.png')
              }
              style={styles.tabIcon}
            />
            <Text style={[
              styles.tabItemTitle,
              { color: index === 2 ? activeColor : inactiveColor }
            ]}>
              {pastCount} Past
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
    marginTop: 25,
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

export default ProfileTabs;

