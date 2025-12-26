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
        resizeMode="cover" // 或者 "contain", "stretch", "repeat"
      >
        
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