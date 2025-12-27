import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import AppHeader from '../../components/AppHeader'
import AppButton from '../../components/AppButton'
import { colors, routes } from '../../config'
import Toast from 'react-native-toast-message'
import { useDispatch } from 'react-redux'
import { saveGetCartData } from '../../redux/reducers/cartReducer'

const Payment = ({ navigation, route }) => {
    const [paymentMethod, setPaymentMethod] = useState('')
    const dispatch = useDispatch()

    const handleCheckout = () => {
        if (paymentMethod == '') {
            return Toast.show({
                type: 'error',
                text1: 'Please select payment method'
            })
        }
        dispatch(saveGetCartData({
            products: [],
            itemTotal: 0,
            deliveryCharge: 30,
            subTotal: 0,
            total: 0,
        }))

        navigation?.replace(routes.ORDER_PLACED)
        Toast.show({
            type: 'success',
            text1: 'Order placed successfully'
        })
    }

    return (
        <View style={styles.container}>
            <AppHeader title='Payment' />
            <View style={styles.box}>
                <TouchableOpacity activeOpacity={0.7} style={styles.codBtn} onPress={() => setPaymentMethod("cod")}>
                    <View style={[styles.radio, paymentMethod == 'cod' && { borderColor: colors.basecolor }]}>
                        <View style={[styles.innerRadio, paymentMethod == 'cod' && { backgroundColor: colors.basecolor }]} />
                    </View>

                    <Text style={styles.codText}>Cash on delivery</Text>
                </TouchableOpacity>
                <AppButton text={"Checkout"} buttonStyle={{
                    marginTop: 20,
                    marginBottom: 40,
                }} onPress={handleCheckout} />
            </View>
        </View>
    )
}

export default Payment