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
  
  return (
    <SafeAreaView style={styles.container}>
      <Header showHomeIcon={true} />
     
      <ScrollView>
        {eventDetail && <DetailHeader event={eventDetail} />}
        <DetailTab index={tabIndex} onChange={setTabIndex} />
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