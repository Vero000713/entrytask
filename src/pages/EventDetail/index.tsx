import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { fetchEventDetail } from '../../services/eventDetail';
import { useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { useEffect } from 'react';
import DetailHeader from './components/DetailHeader';
import DetailTab from './components/DetailTab';
import ImageCarousel from './components/ImageCarousel';
import DetailView from './components/DetailView';

const EventDetail = () => {
  const { eventId } = useRoute<any>().params;
  const [eventDetail, setEventDetail] = useState<any>(null);
  const [tabIndex, setTabIndex] = useState(0);
  
  useEffect(() => {
    fetchEventDetail(eventId).then(res => {
      if (res.success && res.data) {
        setEventDetail(res.data.event);
        console.log(res.data.event);
      }
    }).catch(err => {
      console.log(err);
    });
  }, [eventId]);
  
  const renderTabContent = () => {
    if (!eventDetail) return null;

    switch (tabIndex) {
      case 0: // Details
        return <DetailView event={eventDetail} />;
      case 1: // Participants
        return (
          <View style={styles.tabContent}>
            <Text style={styles.placeholderText}>Participants</Text>
          </View>
        );
      case 2: // Comments
        return (
          <View style={styles.tabContent}>
            <Text style={styles.placeholderText}>Comments</Text>
          </View>
        );
      default:
        return null;
    }
  };
  
  return (
    <SafeAreaView style={styles.container} >
      <Header showHomeIcon={true} />
      <ScrollView>
      
        
        {/* Header */}
        {eventDetail && <DetailHeader event={eventDetail} />}
        
        {/* Tabs */}
        <DetailTab index={tabIndex} onChange={setTabIndex} />
        
        {/* Tab Content */}
        {renderTabContent()}
      </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
  tabContent: {
    padding: 20,
    minHeight: 200,
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default EventDetail;