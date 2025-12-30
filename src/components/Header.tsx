import * as React from "react";
import { Header, Icon } from "@rneui/base";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Image } from "react-native";
export default () => {
  return (
    <Header
      backgroundColor="#8560A9"
      backgroundImageStyle={{}}
      barStyle="default"
     
      centerContainerStyle={{}}
      containerStyle={{ height:100,paddingLeft:20,paddingRight:20 }}
      leftComponent={     <Image 
        source={require('../../assets/icons/search.png')} // 你的搜索图标
        style={{ width: 24, height: 24, tintColor: "black" }}
      />}
      leftContainerStyle={{}}
      linearGradientProps={{}}
      placement="center"
      centerComponent={ <Image 
        source={require('../../assets/icons/logo.png')} // 你的搜索图标
        style={{ width: 24, height: 24, tintColor: "#D5EF7F" }}
      />}
      rightComponent={ <Image 
        source={require('../../assets/icons/default.png')} // 你的搜索图标
        style={{ width: 24, height: 24, tintColor: "white" }}
      />}
      rightContainerStyle={{}}
      statusBarProps={{}}
    />
  );
}