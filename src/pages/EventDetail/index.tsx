import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import { fetchEventDetail } from '../../services/eventDetail';
import { useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { useEffect } from 'react';
import DetailHeader from './components/DetailHeader';
import DetailTab from './components/DetailTab';
import DetailView from './components/DetailView';
import RelativeUsers from './components/relativeUsers';

const EventDetail = () => {
  const { eventId } = useRoute<any>().params;
  const [eventDetail, setEventDetail] = useState<any>(null);
  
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
  
  return (
    <SafeAreaView style={styles.container} >
      <Header showHomeIcon={true} />
      <ScrollView>
        {/* Header */}
        {eventDetail && <DetailHeader event={eventDetail} />}
        
        {/* Tabs */}
        <DetailTab index={0} onChange={() => {}} />
        
        {/* Content */}
        {eventDetail && (
          <>
            <DetailView event={eventDetail} />
            <RelativeUsers eventId={eventId} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
});

export default EventDetail;