import { View, Text } from 'react-native'
import React from 'react'
import styles from './styles'
import AppHeader from '../../components/AppHeader'
import AppImage from '../../components/AppImage'
import { images, routes } from '../../config'
import AppButton from '../../components/AppButton'

const OrderPlaced = ({ navigation, route }) => {
    return (
        <View style={styles.container}>
            <AppImage imageSource={images.successImage} imageStyle={styles.image} />
            <Text style={styles.title}>Order placed successfully</Text>
            <AppButton text={'Go to home'} onPress={() => {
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
            }} />
        </View>
    )
}

export default OrderPlaced