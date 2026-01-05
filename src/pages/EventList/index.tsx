import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import EventList from '../../components/EventList';

const EventListPage = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <EventList />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
  },
});

export default EventListPage;