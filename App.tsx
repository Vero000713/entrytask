/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import React from 'react';
import { View } from 'react-native';
import { Button, Text } from '@rneui/themed';
import LoginPage from './src/pages/LoginPage';
import EventList from './src/pages/EventList'
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/index';
import Toast from 'react-native-toast-message';

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#8560A9" />
      <AppNavigator />
      <Toast />
    </SafeAreaProvider>
  );
};



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

