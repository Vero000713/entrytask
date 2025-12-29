import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  StatusBar,

} from 'react-native';
import { Button } from '@rneui/themed';
// 导入背景图片（根据你的实际路径调整）
const backgroundImage = require('../../../assets/images/login_bg.png');
const filterImage = require('../../../assets/images/filter_bg.png');
const loginLogo = require('../../../assets/images/login_logo.png');
import { Input } from '@rneui/themed';


const LoginPage = () => {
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
            <Input
      placeholder='Username'
     
      inputStyle={{
        color: 'black',          // 输入文字颜色
        fontSize: 16,            // ✅ 这个会影响placeholder和输入文字
      }} 
        placeholderTextColor="#AC8EC9"
      leftIcon={{ type: 'font-awesome', name: 'chevron-left' }}
      containerStyle={styles.inputItem}
    />
     <Input
      placeholder='Password'
      inputStyle={{
        fontSize: 16,            // ✅ 这个会影响placeholder和输入文字
      }} 
      placeholderTextColor="#AC8EC9"
      leftIcon={{ type: 'font-awesome', name: 'chevron-left' }}
       containerStyle={styles.inputItem}
    />

        </View>
        
         <View style={styles.bottomButtonContainer}>
        <Button
          title="SIGN IN"
          buttonStyle={styles.button}
          containerStyle={styles.buttonContainer}
          titleStyle={styles.buttonTitle}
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
    // 可以调整滤镜效果
    opacity: 0.8, // 控制透明度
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
    alignItems: 'center', 

  },
  inputItem:{
    height:40,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 30,  // 圆角
    margin:10,
    lineHeight:40,

  },
  bottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
   
  },
  button: {
  
    height: 64,
    backgroundColor: "#D5EF7F",
   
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