import React from 'react';
import { View, StyleSheet, Animated, Easing, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { images } from '../config';
import AppImage from './AppImage';

const Apploader = () => {
  const isLoading = useSelector(state => state?.UIReducer?.isLoading);
  // console.log('isLoading', isLoading)
  if (!isLoading) {
    return null;
  }

  return (
    <View style={styles.mainBackViewStyle}>
      <View style={styles.loaderStyle}>
        <AppImage
          imageSource={images.loaderImage}
          imageStyle={{
            width: 80,
            height: 80,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainBackViewStyle: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: 99,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  loaderStyle: {
    // backgroundColor: config.colors.lightBackgroundColor,
    maxWidth: '80%',
    zIndex: 5,
    borderRadius: 16,
    justifyContent: 'space-around',
    padding: 10,
  },
});

export default Apploader;
