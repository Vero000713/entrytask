import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { CardStyleInterpolators } from '@react-navigation/stack';
// 导入页面组件
import LoginPage from '../pages/LoginPage';
import EventList from '../pages/EventList';
import MePage from '../pages/MePage/index.tsx';
import EventDetail from '../pages/EventDetail/index.tsx';
const Stack = createStackNavigator();

const AppNavigator = () => {
  // 在 AppNavigator 文件（index.js）开头添加
console.log('AppNavigator 文件被加载');

// 检查导入的组件是否存在
console.log('LoginPage:', LoginPage);
console.log('EventList:', EventList);
console.log('LoginPage 类型:', typeof LoginPage);

console.log('EventList 类型:', typeof EventList);
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          // 全局导航栏样式
          headerStyle: {
            backgroundColor: '#8560A9', // 使用你的主题色
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerBackTitleVisible: false, // iOS 隐藏返回按钮文字
        }}
      >
        {/* 登录页 - 隐藏导航栏 */}
        <Stack.Screen 
          name="Login" 
          component={LoginPage}
          options={{
            headerShown: false,
          }}
        />
        
        {/* 事件列表页 */}
        <Stack.Screen 
          name="EventList" 
          component={EventList}
          options={{
            title: '事件列表',
            // 如果要隐藏导航栏，取消注释下面这行
            headerShown: false,
          }}
          
        />
        <Stack.Screen 
          name="EventDetail" 
          component={EventDetail}
          options={{
            title: '事件详情',
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="MePage" 
          component={MePage}
          options={{
            title: '我的',
            headerShown: false,
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;