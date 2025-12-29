
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// 导入页面组件
import LoginPage from '../pages/LoginPage';
import EventList from '../pages/EventList';


const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Login"
      screenOptions={{
        // 全局导航栏样式
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      {/* 登录页 - 隐藏导航栏 */}
      <Stack.Screen 
        name="Login" 
        component={LoginPage}
        options={{
          headerShown: false, // 登录页不显示导航栏
        }}
      />
      
      {/* 事件列表页 */}
      <Stack.Screen 
        name="EventList" 
        component={EventList}
        options={{
          title: '事件列表',
          // 可添加其他选项，如 headerLeft: null 隐藏返回按钮
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;