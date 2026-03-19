# 清除 AsyncStorage Token 的方法

## 方法 1: 在 React Native Debugger Console 中执行

打开 React Native Debugger，在 Console 中输入以下命令：

```javascript
const { Storage } = require('./src/utils/storage');
Storage.removeToken().then(() => {
  console.log('✅ Token 已清除');
});
```

或者直接使用 AsyncStorage：

```javascript
const AsyncStorage = require('@react-native-async-storage/async-storage').default;
AsyncStorage.removeItem('user_token').then(() => {
  console.log('✅ Token 已清除');
});
```

## 方法 2: 在 App.tsx 中临时添加清除逻辑

在 `App.tsx` 的 `useEffect` 中添加（记得用完删除）：

```javascript
useEffect(() => {
  // 临时清除 token（用完记得删除这段代码）
  Storage.removeToken().then(() => {
    console.log('✅ Token 已清除');
  });
  
  // 原有的初始化逻辑...
}, []);
```

## 方法 3: 使用 React Native CLI 命令（如果支持）

```bash
# iOS
npx react-native run-ios --reset-cache

# Android
npx react-native run-android --reset-cache
```

## 方法 4: 直接在设备上清除（iOS/Android）

### iOS Simulator:
```bash
xcrun simctl erase all
```

### Android Emulator:
在设置中清除应用数据，或重新安装应用

## 推荐方法

最简单的方法是在 React Native Debugger 的 Console 中执行：

```javascript
require('./src/utils/storage').Storage.removeToken().then(() => console.log('✅ Token 已清除'));
```


