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
import AppNavigator from './src/navigation';


const App = () => {
  return (
    <SafeAreaProvider>
      {/* <LoginPage>

      </LoginPage> */}
      <EventList></EventList>
    </SafeAreaProvider>
  );
};

// todo:修改navigation

// import { createStackNavigator } from '@react-navigation/stack';

// const Stack = createStackNavigator();

// const HomeScreen = ({ }) => {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Home Screen</Text>
     
//     </View>
//   );
// };

// const DetailsScreen = () => {
//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Details Screen</Text>
//     </View>
//   );
// };

// const App = () => {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Details" component={DetailsScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

