import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import AppHeader from '../../components/AppHeader'
import AppImage from '../../components/AppImage'
import { images } from '../../config'
import NavigationButton from '../../components/NavigationButton'
import LogoutModal from '../../components/LogoutModal'
import { useSelector } from 'react-redux'

const Profile = ({ navigation, route }) => {
  const [visible, setVisible] = useState(false)
  const userData = useSelector(state => state?.authReducer?.userData)


  return (
    <View style={styles.container}>
      <AppHeader title='Profile' leftImageEnabled={false} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
        <AppImage imageSource={images.dummyuser} imageStyle={styles.profile} />
        <Text style={styles.name}>{userData?.fullName}</Text>
        <Text style={styles.email}>{userData?.email}</Text>

        <NavigationButton icon={images.profile1} title={"Personal Details"} />
        <NavigationButton icon={images.crown} title={"Subscription"} />
        <NavigationButton icon={images.language} title={"Change Language"} />
        <NavigationButton icon={images.setting} title={"Settings"} />
        <NavigationButton icon={images.privacy} title={"About Us"} />
        <NavigationButton icon={images.privacy} title={"Terms & Condition"} />
        <NavigationButton icon={images.privacy} title={"Privacy Policy"} />
        <NavigationButton icon={images.logoutIcon} title={"Logout"} showBorder={false} onPress={() => setVisible(true)} />
      </ScrollView>

      <LogoutModal visible={visible} onChangeVisible={() => setVisible(false)} />
    </View>
  )
}

export default Profile