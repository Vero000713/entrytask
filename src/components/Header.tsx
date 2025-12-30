import * as React from "react";
import { View, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from '@react-navigation/native';

export default () => {
  const navigation = useNavigation();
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
      <TouchableOpacity
        style={styles.rightContainer}
        onPress={() => {
          navigation.navigate('MePage' as never);
        }}
      >
        <Image
          source={require('../../assets/icons/default.png')}
          style={[styles.icon, { tintColor: "white" }]}
        />
      </TouchableOpacity>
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
    justifyContent: 'center',
    width: 44,
    height: 44,
    padding: 10,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

