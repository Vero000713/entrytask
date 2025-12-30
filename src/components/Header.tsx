import * as React from "react";
import { View, Image, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default () => {
  return (

      <View style={styles.header}>
        {/* 左边图标 */}
        <View style={styles.leftContainer}>
          <Image 
            source={require('../../assets/icons/search.png')}
            style={[styles.icon, { tintColor: "black" }]}
          />
        </View>
        
        {/* 中间图标 */}
        <View style={styles.centerContainer}>
          <Image 
            source={require('../../assets/icons/logo.png')}
            style={[styles.icon, { tintColor: "#D5EF7F" }]}
          />
        </View>
        
        {/* 右边图标 */}
        <View style={styles.rightContainer}>
          <Image 
            source={require('../../assets/icons/default.png')}
            style={[styles.icon, { tintColor: "white" }]}
          />
        </View>
      </View>
  
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#8560A9",
  },
  header: {
    backgroundColor: "#8560A9",
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 20,
    paddingRight: 20,
    justifyContent: "space-between",
  },
  leftContainer: {

    alignItems: "flex-start",
  },
  centerContainer: {
    
    alignItems: "center",
  },
  rightContainer: {
    
    alignItems: "flex-end",
  },
  icon: {
    width: 24,
    height: 24,
  },
});