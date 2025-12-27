import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,

} from 'react-native';
import { Button } from '@rneui/themed';
// 导入背景图片（根据你的实际路径调整）
const backgroundImage = require('../../../assets/images/bg.png');


import { Input } from '@rneui/themed';




const LoginPage = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={backgroundImage}
        style={styles.background}
        resizeMode="cover" 
      >
       {/* 输入框 */}
        <View style={styles.bottomInputContainer}>
            <Input
      placeholder='Username'
      placeholderTextColor="rgba(255, 255, 255, 0.6)"
      leftIcon={{ type: 'font-awesome', name: 'chevron-left' }}
      containerStyle={styles.inputItem}
    />
     <Input
      placeholder='Password'
      placeholderTextColor="rgba(255, 255, 255, 0.6)"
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
   
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
  bottomInputContainer:{
    position:"absolute",
    bottom:100,
    width:"100%",//注意：设置为父元素100%，宽度就撑开了，不然居中没用
    alignItems: 'center', 

  },
  inputItem:{
    width:300,
    height:55,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 30,  // 圆角
    margin:10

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