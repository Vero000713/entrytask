import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
// 导入页面组件
import LoginPage from '../pages/LoginPage';
import EventList from '../pages/EventList';
import MePage from '../pages/MePage/index';
import EventDetail from '../pages/EventDetail/index';
import { Storage } from '../utils/storage';

// 定义导航参数类型
export type RootStackParamList = {
  Login: undefined;
  EventList: undefined;
  EventDetail: {
    eventId: string | number;
  };
  MePage: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const [initialRouteName, setInitialRouteName] = useState<string>('Login');
  const [isReady, setIsReady] = useState(false);

  // 检查 token 是否存在，决定初始路由
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await Storage.getToken();
        if (token) {
          setInitialRouteName('EventList');
        } else {
          setInitialRouteName('Login');
        }
      } catch (error) {
        console.error('检查 token 失败:', error);
        setInitialRouteName('Login');
      } finally {
        setIsReady(true);
      }
    };
    
    checkAuth();
  }, []);

  // 如果还没准备好，不渲染导航器
  if (!isReady) {
    return null; // 或者显示一个加载屏幕
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
      
        initialRouteName={initialRouteName as 'Login' | 'EventList'}
        screenOptions={{
          // 全局导航栏样式
          headerStyle: {
            backgroundColor: '#8560A9', // 使用你的主题色
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerBackTitle: 'Back', // iOS 隐藏返回按钮文字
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

