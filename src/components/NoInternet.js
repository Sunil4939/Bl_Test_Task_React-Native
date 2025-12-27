import { View, Text, StyleSheet, Image, Linking, Alert, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import { colors, constant, fonts, images,  } from '../config'
import AppImage from './AppImage'
import { useNetInfo } from '@react-native-community/netinfo'

const NoInternet = () => {

    const [showOnline, setShowOnline] = useState(false)
    const internetState = useNetInfo();

    useEffect(() => {
        if (internetState?.isInternetReachable) {
            setTimeout(() => {
                setShowOnline(false)
            }, 1000);
        } else if (internetState?.isInternetReachable == false) {
            setShowOnline(true)
        }
    }, [internetState?.isInternetReachable])

    console.log("isInternetConnected: ", internetState)

    return (
        <>
            {internetState?.isConnected == false ?
                <View style={styles.container}>
                    <Text style={styles.title}>No Internet</Text>
                    <Text style={styles.text}>No internet connection detected. Please check your network and try again.</Text>
                    <AppImage imageSource={images.noWifi} imageStyle={styles.image} />
                </View>
                :
                internetState?.isInternetReachable == false ?
                    <View style={styles.weakBox}>
                        <Text style={styles.weak}>Offline</Text>
                    </View>
                    :
                    showOnline &&
                    <View style={[styles.weakBox, { backgroundColor: colors.green }]}>
                        <Text style={styles.weak}>Back Online</Text>
                    </View>
            }
        </>
    )
}

export default NoInternet

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        position: "absolute",
        zIndex: 9,
        flex: 1,
        alignItems: "center",
        // justifyContent: "flex-end",
        justifyContent: 'center',
        backgroundColor: "#fff",
        paddingHorizontal: 16,
    },
    image: {
        width: 32,
        height: 32,
        marginTop: 10,
    },
    title: {
        fontFamily: fonts.Inter_SemiBold,
        fontSize: 18,
        color: colors.textColor1,
        textAlign: "center",
        // marginTop: 20,
        marginBottom: 8
    },
    text: {
        width: '80%',
        fontFamily: fonts.Inter_Regular,
        fontSize: 14,
        color: colors.textColor2,
        textAlign: "center",
    },
    button: {
        marginTop: constant.height * .1,
        marginBottom: 20,
    },

    weakBox: {
        width: '100%',
        backgroundColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 7,
        paddingBottom: Platform.OS == 'ios' ? 20 : 7,
        // position: 'absolute',
        // bottom: 0,
        // left: 0,
    },
    weak: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 14,
        color: colors.white,
        textAlign: "center",
        marginBottom: -2
    },
})