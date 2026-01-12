import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

interface DetailTabProps {
  onTabChange: (index: number) => void;
  activeTab: number;
  setActiveTab: (index: number) => void;
}


const DetailTab = ({ onTabChange, activeTab,setActiveTab }: DetailTabProps) => {



  const handleTabClick = (index: number) => {
    setActiveTab(index);
    onTabChange(index);
    console.log('index',index);
  };
  return (
    <View style={styles.tabContainer}>
      <TouchableOpacity style={styles.tabItemContainer} onPress={() => handleTabClick(0)}>
        <Image source={activeTab === 0 ? require('../../../assets/icons/active_detail.png') : require('../../../assets/icons/detail.png')} style={styles.tabItemIcon} />
        <Text style={[styles.tabItemText, activeTab === 0 && styles.activeItemText]}>Details</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tabItemContainer} onPress={() => handleTabClick(1)}>
        <Image source={activeTab === 1 ? require('../../../assets/icons/active_participants.png') : require('../../../assets/icons/participants.png')} style={styles.tabItemIcon} />
        <Text style={[styles.tabItemText, activeTab === 1 && styles.activeItemText]}>Participants</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tabItemContainer} onPress={() => handleTabClick(2)}>
        <Image source={activeTab === 2 ? require('../../../assets/icons/active_comments.png') : require('../../../assets/icons/comments.png')} style={styles.tabItemIcon} />
        <Text style={[styles.tabItemText, activeTab === 2 && styles.activeItemText]}>Comments</Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  tabContainer: {

    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
   
  },
  tabItemContainer: {
    flex: 1,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#E8E8E8',

  },
  tabItemText: {
    fontSize: 12,
    color: '#8C8C8C',
  },
  activeItemText:{
    color: "#AECB4F",
   
  }
,  tabItemIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
});

export default DetailTab;
