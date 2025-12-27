import { View, Text, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { asyncKeys, images, routes } from '../../config';
import { saveToken, saveUserData } from '../../redux/reducers/authReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './styles'
import AppImage from '../../components/AppImage';

const Splash = ({ navigation, route }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    getUserToken();
  }, []);

  const getUserToken = async () => {
    const userToken = await AsyncStorage.getItem(asyncKeys.USER_TOKEN);
    const data = await AsyncStorage.getItem(asyncKeys.USER_DATA);
    const userdata = JSON?.parse(data);
    console.log('userdata', userdata);
    setTimeout(function () {
      if (userToken) {
        dispatch(saveToken(userToken));
        dispatch(saveUserData(userdata));
        navigation?.reset({
          index: 0,
          routes: [
            {
              name: routes.APP_TABS,
              params: {
                screen: routes?.HOME,
              },
            },
          ],
        });
      } else {
        navigation?.reset({
          index: 0,
          routes: [{ name: routes.LOGIN }],
        });
        
      }
    }, 3000);
  };

  return (
    <ImageBackground style={styles.container} source={images.bg}>
      <AppImage imageStyle={styles.logo} imageSource={images.logo} />
    </ImageBackground>
  )
}

export default Splash