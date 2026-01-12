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

import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Button, Text } from '@rneui/themed';
import LoginPage from './src/pages/LoginPage';
import EventList from './src/pages/EventList'
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/index';
import Toast from 'react-native-toast-message';
import storage from './src/utils/storage';
import api from './src/services/basic';
import { useUserStore } from './src/stores/useUserStore';
import { getUserInfo } from './src/services/user';

const App = () => {
  // 首次进入 app 时，从 storage 读取 token 并设置到 api 实例
  useEffect(() => {
    // Storage.removeToken(); 
    const initToken = async () => {
      try {
        const token = await storage.getToken();
        if (token) {
          api.setToken(token);
          console.log('从 storage 恢复 token 到 api 实例');

          const userInfo = await getUserInfo();
          if (userInfo) {
            console.log('首次启动获取用户信息成功:', userInfo.data.data);
            const userData = userInfo.data.data;
            const user = {
              id: String(userData.id),
              username: userData.username,
              email: userData.email,
              avatar: userData.avatar,
            };
            
            // 3. 将用户信息存储到 zustand store
            useUserStore.getState().setUser(user);
            // useUserStore.getState().setUser(userInfo.data);
          } else {
            console.error('获取用户信息失败:', userInfo);
          }
        }
      } catch (error) {
        console.error('初始化 token 失败:', error);
      }
    };
    
    initToken();
  }, []);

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

