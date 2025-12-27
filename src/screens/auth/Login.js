import { View, Text, SafeAreaView, ImageBackground, StatusBar, KeyboardAvoidingView, ScrollView, Image, TouchableOpacity, Platform } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { asyncKeys, colors, constant, fonts, images, routes, sizes } from '../../config'
import AppButton from '../../components/AppButton'
import { useDispatch } from 'react-redux'
import AppTextInput from '../../components/AppInput'
import AppImage from '../../components/AppImage'
import { getDeviceDetails } from '../../utils/getDeviceInfo'
import { SagaActions } from '../../redux/sagas/SagaActions'
import validation from '../../utils/validation'
import AsyncStorage from '@react-native-async-storage/async-storage'
import styles from './styles'
import Toast from 'react-native-toast-message'
import { saveToken, saveUserData } from '../../redux/reducers/authReducer'

const Login = ({ navigation, route, }) => {

  const dispatch = useDispatch()
  const [secureEntry, setSecureEntry] = useState(true);
  const [oldData, setOldData] = useState(null)
  const [isRememberMeEnabled, setIsRememberMeEnabled] = useState(false)
  const [postData, setPostData] = useState({
    "email": "",
    "password": "",
  })

  useEffect(() => {
    const fetchLoginData = async () => {
      try {
        let loginData = await AsyncStorage.getItem(asyncKeys.LOGIN_DATA);
        console.log("loginData: ", loginData);

        if (loginData) {
          let parsedData = JSON.parse(loginData);
          setOldData(parsedData)
          if (parsedData?.email) {
            setPostData(prevData => ({
              ...prevData,
              email: parsedData?.email || '',
              password: parsedData?.password,
            }));
          }
        }
      } catch (error) {
        console.log("Error fetching login data: ", error);
      }
    };

    fetchLoginData();

  }, [])


  const handleChange = (name, value) => {
    setPostData({
      ...postData,
      [name]: value
    })
  }

  const handleSubmit = async () => {

    // Email validation
    if (!postData?.email?.trim()) {
      return Toast.show({
        type: 'error',
        text1: 'Email is required',
      });
    }

    if (!validation('email', postData?.email)) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid email',
      });
    }

    // Password validation
    if (!postData?.password) {
      return Toast.show({
        type: 'error',
        text1: 'Password is required',
      });
    }

    const userList = await AsyncStorage.getItem(asyncKeys.USER_LIST);
    const users = userList ? JSON.parse(userList) : [];

    if (!users?.length) {
      return Toast.show({
        type: 'error',
        text1: 'No user found. Please sign up first.',
      });
    }

    const isEmailExists = users?.some(
      u => u?.email?.toLowerCase() === postData?.email?.trim()?.toLowerCase()
    );

    if (!isEmailExists) {
      return Toast.show({
        type: 'error',
        text1: 'Email is not registered',
      });
    }


    // 🔍 Find user
    const loggedInUser = users?.find(
      u =>
        u?.email?.toLowerCase() === postData?.email?.trim()?.toLowerCase() &&
        u?.password === postData?.password
    );

    if (!loggedInUser) {
      return Toast.show({
        type: 'error',
        text1: 'Invalid email or password',
      });
    }

    // 💾 Remember Me
    if (isRememberMeEnabled) {
      const loginObject = {
        email: postData?.email?.trim(),
        password: postData?.password
      };

      await AsyncStorage.setItem(
        asyncKeys.LOGIN_DATA,
        JSON.stringify(loginObject)
      );
    }

    await AsyncStorage.setItem(asyncKeys.USER_TOKEN, "Login");
    await AsyncStorage.setItem(asyncKeys.USER_DATA, JSON.stringify(loggedInUser));
    dispatch(saveToken("Login"))
    dispatch(saveUserData(loggedInUser))

    // ✅ Login success
    Toast.show({
      type: 'success',
      text1: 'Login successful',
    });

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

  };


  console.log("device info : ", postData, oldData)

  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'}
        backgroundColor={'transparent'} translucent
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 150,
          }}
        >
          <Text style={styles.title}>Login</Text>
          <Text style={styles.text}>Create an account or log in to explore our application</Text>

          <AppTextInput
            inputTextLabel={'Email Address'}
            placeholder={'Email Address'}
            keyboardType={"email-address"}
            onChangeText={text => handleChange('email', text)}
            value={postData?.email}
            viewStyle={{ marginHorizontal: 0 }}
          />

          <AppTextInput
            inputTextLabel={'Password'}
            placeholder={'*********'}
            onChangeText={text => handleChange('password', text)}
            value={postData?.password}
            secureTextEntry={secureEntry}
            viewStyle={{ marginHorizontal: 0 }}
            rightIcon={
              secureEntry == true
                ? images.eyeslash
                : images.eye
            }
            rightIconPress={() => setSecureEntry(!secureEntry)}
          />
          <View style={styles.checkRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  setIsRememberMeEnabled(!isRememberMeEnabled);
                }}>
                <AppImage
                  imageStyle={{
                    width: 24,
                    height: 24,
                  }}
                  imageSource={
                    isRememberMeEnabled
                      ? images.rectangleFillIcon
                      : images.rectangleUnFillIcon
                  }
                />
              </TouchableOpacity>
              <Text
                style={{
                  fontFamily: fonts.Inter_Medium,
                  fontSize: 13,
                  color: colors.textColor2,
                  textAlign: 'left',
                  lineHeight: 18,
                  marginHorizontal: 5,
                }}>
                Remember Me
              </Text>
            </View>
            <Text
              // onPress={() => {
              //   navigation.navigate(routes.FORGOT_PASSWORD);
              // }}
              style={{
                fontFamily: fonts.Inter_SemiBold,
                fontSize: 13,
                color: colors.blueColor,
                textAlign: 'left',
                lineHeight: 18,
              }}>
              Forgot Password?
            </Text>
          </View>
          <AppButton text="Log In" onPress={handleSubmit} buttonStyle={{ marginTop: 30 }} />

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginVertical: 20,
            }}>
            <Text
              style={{
                fontFamily: fonts.Inter_Medium,
                fontSize: 13,
                color: colors.textColor2,
                lineHeight: 18,
              }}>
              Don't have an account?
            </Text>
            <Text
              onPress={() => navigation.navigate(routes.REGISTER)}
              style={{
                fontFamily: fonts.Inter_Medium,
                fontSize: 13,
                color: colors.blueColor,
                marginHorizontal: 4,
              }}>
              Register
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

export default Login

