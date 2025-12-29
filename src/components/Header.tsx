import * as React from "react";
import { Header, Icon } from "@rneui/base";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default () => {
  return (
    <Header
      backgroundColor="#8560A9"
      backgroundImageStyle={{}}
      barStyle="default"
      centerComponent={{ icon: "rowing" }}
      centerContainerStyle={{}}
      containerStyle={{ height:100 }}
      leftComponent={{ icon: "Search", color: "black" }}
      leftContainerStyle={{}}
      linearGradientProps={{}}
      placement="center"
      rightComponent={{ icon: "circle", color: "#fff" }}
      rightContainerStyle={{}}
      statusBarProps={{}}
    />
  );
}