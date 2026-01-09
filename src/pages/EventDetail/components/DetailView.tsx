import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image
} from 'react-native';
import { secureUrl } from '../../../utils/formats';


const DetailView  = ({images,description}:{images:string[],description:string}) => {
  
  
  
  return (
    <View style={styles.container}>
        <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.imageList}>
          {images.map((image,index)=>{
            return (
              <Image key={index} source={{ uri: secureUrl(image) }} style={styles.imageItem} />
            )
          })}
        </ScrollView>
      <Text style={styles.description}>{description}</Text>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FAF9FC',
  },
  description: {
    fontSize: 14,
    color: '#67616D',
  },
  imageList:{
    marginBottom: 12,
  },
  imageItem:{
    width: 180,
    height: 100,
    borderRadius: 10,
  
  }
});

export default DetailView;

