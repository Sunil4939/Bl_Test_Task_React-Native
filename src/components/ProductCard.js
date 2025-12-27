import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { colors, constant, fonts, routes } from '../config'
import AppImage from './AppImage'
import LinearGradient from 'react-native-linear-gradient'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'
import { useDispatch, useSelector } from 'react-redux'
import { saveGetCartData } from '../redux/reducers/cartReducer'
import { useNavigation } from '@react-navigation/native'

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)

const ProductCard = ({ title, sku, price, image, loading, onPressAddToCart, isAdded }) => {

    const navigation = useNavigation()

    if (loading) {
        return (
            <View style={styles.card}>
                <ShimmerPlaceholder style={styles.image} />
                <View style={styles.box}>
                    <ShimmerPlaceholder style={styles.title1} />
                    <ShimmerPlaceholder style={styles.sku1} />
                    <ShimmerPlaceholder style={styles.price1} />
                    <ShimmerPlaceholder style={styles.btn1} />
                </View>
            </View>
        )
    }

    return (
        <View style={styles.card}>
            <AppImage imageSource={{ uri: image }} imageStyle={styles.image} />
            <View style={styles.box}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.sku} numberOfLines={1}>SKU: <Text style={{ color: colors.textColor1 }}>{sku}</Text></Text>
                <Text style={styles.price}>{price} Rs.</Text>
                <TouchableOpacity activeOpacity={0.7} style={styles.btn} onPress={() => {
                    if (isAdded) {
                        navigation?.reset({
                            index: 0,
                            routes: [
                                {
                                    name: routes.APP_TABS,
                                    params: {
                                        screen: routes.CART,
                                    },
                                },
                            ],
                        });
                    } else {
                        onPressAddToCart && onPressAddToCart()
                    }
                }}>
                    <Text style={styles.btnText}>{isAdded ? "View Cart" : "Add To Cart"}</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default ProductCard

const styles = StyleSheet.create({
    card: {
        width: '48%',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: colors.borderColor,
        backgroundColor: colors.white,
        overflow: 'hidden'
    },
    image: {
        width: "100%",
        height: 100,
    },
    box: {
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    title: {
        fontFamily: fonts.Inter_SemiBold,
        fontSize: 14,
        color: colors.textColor1,
    },
    sku: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 12,
        color: colors.gray,
        marginTop: 5,
    },
    price: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 14,
        color: colors.textColor1,
        marginTop: 5,
    },
    btn: {
        width: '100%',
        height: 35,
        borderRadius: 7,
        backgroundColor: colors.basecolor,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    btnText: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 13,
        color: colors.white,
    },

    // 
    title1: {
        width: '100%',
        marginBottom: 5,
    },
    sku1: {
        width: '80%',
        marginBottom: 5,
    },

    price1: {
        width: '50%',
        marginBottom: 5,
    },
    btn1: {
        width: '100%',
        height: 35,
        borderRadius: 7,
    },
})