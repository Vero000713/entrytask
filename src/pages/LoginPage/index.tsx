import React, { useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Button } from '@rneui/themed';
// 导入背景图片（根据你的实际路径调整）
const backgroundImage = require('../../assets/images/login_bg.png');
const filterImage = require('../../assets/images/filter_bg.png');
const loginLogo = require('../../assets/images/login_logo.png');
import { Input } from '@rneui/themed';
import { login } from '../../services/login';
import { useNavigation } from '@react-navigation/native';

const LoginPage = () => {
  const navigation = useNavigation();

  //处理登陆逻辑
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // 验证用户名：3-16位数字、字母和下划线
  const validateUsername = (value: string) => {
    if (!value) {
      setUsernameError('');
      return false;
    }
    const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
    if (!usernameRegex.test(value)) {
      setUsernameError('Username format is incorrect');
      return false;
    }
    setUsernameError('');
    return true;
  };

  // 验证密码：3-16位数字、字母
  const validatePassword = (value: string) => {
    if (!value) {
      setPasswordError('');
      return false;
    }
    const passwordRegex = /^[a-zA-Z0-9]{3,16}$/;
    if (!passwordRegex.test(value)) {
      setPasswordError('Password format is incorrect');
      return false;
    }
    setPasswordError('');
    return true;
  };

  // 处理用户名输入
  const handleUsernameChange = (value: string) => {
    setUsername(value);
    validateUsername(value);
  };

  // 处理密码输入
  const handlePasswordChange = (value: string) => {
    setPassword(value);
    validatePassword(value);
  };

  // 检查是否可以登录
  const canLogin = () => {
    return username && password && !usernameError && !passwordError;
  };

  const handleLogin = () => {
    // 最终验证
    const isUsernameValid = validateUsername(username);
    const isPasswordValid = validatePassword(password);
    
    if (!isUsernameValid || !isPasswordValid) {
      return;
    }
    
    login(username, password).then(data => {
      console.log('Login response:', data); // 调试用
      
      if (data.success && data.token) {
        // 登录成功后跳转到 EventList
        navigation.navigate('EventList' as never);
      } else {
        // 登录失败的情况 - 统一显示用户名或密码错误
        Alert.alert(
          'Login Failed',
          'Invalid username or password',
          [
            { text: 'Retry', onPress: () => {} },
            { text: 'Cancel', style: 'cancel' }
          ]
        );
      }
    }).catch(error => {
      Alert.alert(
        'Network Error',
        error.message || 'Request failed, please check your network connection',
        [{ text: 'OK' }]
      );
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      {/* 背景图片 */}
      <ImageBackground
        source={backgroundImage}
        style={styles.background}
        resizeMode="cover" 
      >
          {/* 紫色滤镜背景图片 */}
         <ImageBackground
        source={filterImage}  // 上层滤镜/效果
        style={styles.filterLayer}
        resizeMode="cover"
      >

        {/* 标题 */}
        <View style={styles.titleContainer}>
          <Text style={styles.subtitle}>FIND THE MOST LOVED ACTIVITIES</Text>
          <Text style={styles.title}>BLACK CAT</Text>
        </View>

        {/* logo图片 */}
        <View style={styles.loginLogoContainer}>
        <Image source={loginLogo} style={styles.loginLogo} />
        </View>
        {/* 输入框 */}
        <View style={styles.bottomInputContainer}>
          <View style={styles.inputWrapper}>
            <Input
              placeholder='Username'
              value={username}
              onChangeText={handleUsernameChange}
              inputStyle={styles.inputText} 
              inputContainerStyle={styles.inputContainer}
              placeholderTextColor="#AC8EC9"
              leftIcon={  <Image
                source={require('../../assets/icons/personIcon.png')} // 根据你的图片路径调整
                style={styles.smallIcon}
              />}
              containerStyle={styles.inputItem}
            />
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{usernameError || ' '}</Text>
            </View>
          </View>
          <View style={styles.inputWrapper}>
            <Input
              placeholder='Password'
              value={password}
              onChangeText={handlePasswordChange}
              secureTextEntry={true}
              inputStyle={styles.inputText} 
              inputContainerStyle={styles.inputContainer}
              placeholderTextColor="#AC8EC9"
              leftIcon={  <Image
                source={require('../../assets/icons/key.png')} // 根据你的图片路径调整
                style={styles.smallIcon}
              />}
              containerStyle={styles.inputItem}
            />
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{passwordError || ' '}</Text>
            </View>
          </View>
        </View>
        
         <View style={styles.bottomButtonContainer}>
        <Button
          title="SIGN IN"
          buttonStyle={[styles.button, !canLogin() && styles.buttonDisabled]}
          containerStyle={styles.buttonContainer}
          titleStyle={styles.buttonTitle}
          onPress={handleLogin}
          disabled={!canLogin()}
        />
      </View>
      </ImageBackground>
      </ImageBackground>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  filterLayer: {
    flex: 1,
    width: '100%',
    height: '100%',
  
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
   
  },
  titleContainer:{
    paddingTop:100,
  },
  subtitle: {
    fontSize: 16,
    color: '#D5EF7F',
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D5EF7F',
    textAlign: 'center',
    marginBottom: 16,
  },
  loginLogoContainer:{
    marginBottom: 20,
    alignItems: 'center', 
  
  },
  loginLogo:{
    width:64,
    height:64,
  },
  bottomInputContainer:{
    position:"absolute",
    
    bottom:100,
    width:"100%",//注意：设置为父元素100%，宽度就撑开了，不然居中没用
    paddingLeft:40,
    paddingRight:40,
    

  },
  inputWrapper: {
    width: '100%',
    marginBottom: 5,
  },
  inputItem:{
    height:40,
    borderWidth: 1,
    borderRadius: 30,  // 圆角
    margin:10,
    lineHeight:40,
    borderColor: 'white',


  },
  inputText: {
    color: 'black',          // 输入文字颜色
    fontSize: 16,
    marginBottom:10,
  },
  inputContainer: {
    borderBottomWidth: 0,    // 移除默认的下划线
    alignItems: 'center',    // 垂直居中对齐
    paddingHorizontal: 0,
   
  },
  errorContainer: {
    minHeight: 15,
    justifyContent: 'flex-start',
    paddingLeft: 20,

  },
  errorText: {
    color: 'red',
    fontSize: 12,
  },
  bottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
   
  },
  smallIcon: {
    width: 16,
    height: 16, 
    marginBottom:10,
    
  },
  button: {
    height: 64,
    backgroundColor: "#D5EF7F",
  },
  buttonDisabled: {
    backgroundColor: "#CCCCCC",
    opacity: 0.6,
  },
  buttonContainer: {
    width: '100%', // 宽度拉满
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
     color:"black"
  },
});

export default LoginPage;