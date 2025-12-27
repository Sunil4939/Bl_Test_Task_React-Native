import { View, Text, SafeAreaView, ImageBackground, StatusBar, KeyboardAvoidingView, ScrollView, Image, TouchableOpacity, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles'
import { asyncKeys, colors, constant, fonts, images, routes } from '../../config'
import AppTextInput from '../../components/AppInput'
import PhoneInput from '../../components/PhoneInput'
import AppButton from '../../components/AppButton'
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Icons from '../../components/Icons'
import moment from 'moment';
import AppImage from '../../components/AppImage'
import { getDeviceDetails } from '../../utils/getDeviceInfo'
import validation from '../../utils/validation'
import PasswordValidation from '../../components/PasswordValidation'
import pickMedia from '../../utils/pickMedia'
import { useDispatch } from 'react-redux'
import { SagaActions } from '../../redux/sagas/SagaActions'
import Toast from 'react-native-toast-message'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { saveToken, saveUserData } from '../../redux/reducers/authReducer'
import { showLoader } from '../../redux/reducers/UIReducer'

const Register = ({ navigation, route }) => {

  const dispatch = useDispatch()
  const [secureEntry, setSecureEntry] = useState(true);
  const [secureEntry1, setSecureEntry1] = useState(true);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [agree, setAgree] = useState(false)
  const [phoneError, setPhoneError] = useState(false)
  const [passwordError, setPasswordError] = useState(false)
  const [postData, setPostData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    countryCode: constant.countryCode,
    flag: constant.countryFlag,
    dateOfBirth: '',
    gender: '',
    confirmPassword: '',
  })

  const handleChange = (name, value) => {
    setPostData({
      ...postData,
      [name]: value
    })
  }

  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 18);

  const genderlist = [
    {
      name: 'Male',
      icon: images.male,
      value: 'Male'
    },
    {
      name: 'Female',
      icon: images.female,
      value: 'Female'
    },
  ]


  const handleSubmit = async () => {
    const userList = await AsyncStorage.getItem(asyncKeys.USER_LIST);
    const users = userList ? JSON.parse(userList) : [];

    console.log('users', users)

    if (!postData?.fullName?.trim()) {
      return Toast.show({ type: 'error', text1: 'Name is required' });
    }

    if (!postData?.phoneNumber?.trim()) {
      return Toast.show({ type: 'error', text1: 'Phone number is required' });
    }

    if (phoneError) {
      return Toast.show({ type: 'error', text1: 'Please enter valid phone number' });
    }

    if (!postData?.email?.trim()) {
      return Toast.show({ type: 'error', text1: 'Email is required' });
    }

    if (!validation('email', postData?.email)) {
      return Toast.show({ type: 'error', text1: 'Invalid email' });
    }

    if (!postData?.password) {
      return Toast.show({ type: 'error', text1: 'Password is required' });
    }

    if (passwordError) {
      return Toast.show({
        type: 'error',
        text1: 'Please enter a strong new password',
      });
    }

    if (!postData?.confirmPassword) {
      return Toast.show({
        type: 'error',
        text1: 'Confirm password is required',
      });
    }

    if (postData?.password !== postData?.confirmPassword) {
      return Toast.show({
        type: 'error',
        text1: 'Confirm password does not match',
      });
    }

    if (!agree) {
      return Toast.show({
        type: 'error',
        text1: 'Please accept terms and conditions',
      });
    }

    const isEmailExists = users?.some(
      u => u?.email?.toLowerCase() === postData?.email?.trim()?.toLowerCase()
    );

    if (isEmailExists) {
      return Toast.show({
        type: 'error',
        text1: 'Email already exists',
      });
    }

    const newUser = {
      ...postData,
      email: postData?.email?.trim()?.toLowerCase(),
    };

    users?.push(newUser);
    await AsyncStorage.setItem(asyncKeys.USER_LIST, JSON.stringify(users));
    await AsyncStorage.setItem(asyncKeys.USER_TOKEN, "Login");
    await AsyncStorage.setItem(asyncKeys.USER_DATA, JSON.stringify(newUser));
    dispatch(saveToken("Login"))
    dispatch(saveUserData(newUser))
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

    Toast.show({
      type: 'success',
      text1: 'User registered successfully',
    });
  };


  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'}
        backgroundColor={'transparent'} translucent
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : ''}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 150, }}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.already}>Already have an account? <Text style={{ color: '#4D81E7', fontFamily: fonts.Inter_SemiBold }} onPress={() => navigation.goBack()}>Login</Text></Text>

          <AppTextInput
            inputTextLabel={'Name'}
            placeholder={'Name'}
            onChangeText={text => handleChange('fullName', text?.trimStart())}
            value={postData?.fullName}
            viewStyle={{ marginHorizontal: 0 }}
          />

          <PhoneInput
            placeholder="Phone Number"
            label={"Phone Number"}
            onChangeText={text => handleChange('phoneNumber', text)}
            onchangeError={(val) => setPhoneError(val)}
            onChangeCountry={(country) => {
              console.log("country: ", country)
              setPostData({
                ...postData,
                'countryCode': `+${country.callingCode[0]}`,
                'flag': country.cca2
              })
            }}
            value={postData.phoneNumber}
          />

          <AppTextInput
            inputTextLabel={'Email'}
            placeholder={'Email'}
            onChangeText={text => handleChange('email', text)}
            value={postData?.email}
            keyboardType="email-address"
            viewStyle={{ marginHorizontal: 0 }}
          />

          <AppTextInput
            inputTextLabel={'Birth of date'}
            placeholder={'Birth of date'}
            optional={true}
            editable={false}
            value={postData?.dateOfBirth ? moment(postData?.dateOfBirth).format('DD/MM/YYYY') : null}
            viewStyle={{ marginHorizontal: 0 }}
            rightIcon={images.calendar}
            onPress={() => setShowTimePicker(true)}
            rightIconPress={() => setShowTimePicker(true)}
          />
          <DateTimePickerModal
            isVisible={showTimePicker}
            mode="date"
            onConfirm={(date) => {
              console.log("date: ", date)
              setShowTimePicker(false);
              handleChange('dateOfBirth', date?.toISOString())
            }}
            onCancel={() => {
              setShowTimePicker(false);
            }}
            date={postData?.dateOfBirth ? new Date(postData?.dateOfBirth) : new Date(maxDate)}
            // minimumDate={new Date(1900, 0, 1)}
            maximumDate={maxDate}
            confirmTextIOS={'Confirm'}
            cancelTextIOS={'Cancel'}
          />


          <>
            {/* (Optional) */}
            <Text style={styles.label}>Gender (Optional)</Text>
            <View style={styles.genderRow}>
              {genderlist?.map((item, index) => (
                <TouchableOpacity key={index} activeOpacity={0.6} style={[styles.genderBox, postData.gender == item?.value && { borderColor: colors.basecolor }]}
                  onPress={() => handleChange('gender', item?.value)}
                >
                  <Icons src={item?.icon} style={styles.genderIcon} color={postData.gender == item?.value ? colors.basecolor : '#ACB5BB'} />
                </TouchableOpacity>
              ))}
            </View>
          </>



          <AppTextInput
            inputTextLabel={'Set Password'}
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
          <AppTextInput
            inputTextLabel={'Confirm Password'}
            placeholder={'*********'}
            onChangeText={text => handleChange('confirmPassword', text)}
            value={postData?.confirmPassword}
            secureTextEntry={secureEntry1}
            viewStyle={{ marginHorizontal: 0 }}
            rightIcon={
              secureEntry1 == true
                ? images.eyeslash
                : images.eye
            }
            rightIconPress={() => setSecureEntry1(!secureEntry1)}
          />

          <PasswordValidation password={postData?.password} onError={value => setPasswordError(value)} />

          <View style={styles.remberView}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                setAgree(!agree);
              }}>
              <AppImage
                imageStyle={{
                  width: 24,
                  height: 24,
                }}
                imageSource={
                  agree
                    ? images.rectangleFillIcon
                    : images.rectangleUnFillIcon
                }
              />
            </TouchableOpacity>
            <Text style={styles.rembMeText}>I agree to the
              <Text style={[styles.rembMeText, { color: "#4D81E7" }]}
              //  onPress={() => navigation.navigate(routes.POLICY, { title: "Terms & Conditions", type: "T&C" })}
              > Terms & Privacy Policy.</Text>
            </Text>

          </View>

          <AppButton text="Next" onPress={handleSubmit} buttonStyle={{ marginVertical: 20 }} />

        </ScrollView>
      </KeyboardAvoidingView>

    </View>
  )
}

export default Register