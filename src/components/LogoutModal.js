import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import Modal from 'react-native-modal';
import { asyncKeys, colors, fonts, images, routes, sizes } from '../config';
import AppButton from './AppButton';
import Icons from './Icons';
import { useDispatch } from 'react-redux'
import { SagaActions } from '../redux/sagas/SagaActions';
import { useNavigation } from '@react-navigation/native';
import { saveToken } from '../redux/reducers/authReducer';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LogoutModal = ({
    visible,
    onChangeVisible,
    onPress,
    type = 'logout',
}) => {

    const dispatch = useDispatch()
    const navigation = useNavigation();

    const onLogout = async () => {
        dispatch({
            type: SagaActions.LOGOUT,
            payload: {}
        })
        await AsyncStorage.removeItem(asyncKeys.USER_TOKEN)
        await AsyncStorage.removeItem(asyncKeys.USER_DATA)

        onChangeVisible && onChangeVisible(false)
        navigation?.reset({
            index: 0,
            routes: [{ name: routes.LOGIN }],
        });
    }

    return (
        <Modal
            isVisible={visible}
        >
            <View style={styles.modalbox}>
                <View style={styles.iconBox}>
                    <Icons src={type == 'logout' ? images.logout : images.logout} size={54} />
                </View>
                <Text style={styles.title}>{type == 'logout' ? 'Logout' : 'Delete Account'}</Text>

                <Text style={styles.message}>{type == 'logout' ? 'Are you sure you want to Logout this application?' : 'Are you sure you want to delete your account this application?'}</Text>

                <View style={styles.btnRow}>
                    <AppButton text={'Cancel'} buttonStyle={{ backgroundColor: colors.white, width: '48%' }} textStyle={{ color: colors.basecolor }} onPress={() => onChangeVisible(false)} />
                    <AppButton text={type == 'logout' ? 'Yes, Logout' : 'Delete Account'} buttonStyle={{ width: '48%' }} onPress={onLogout} />
                </View>

            </View>
        </Modal>
    );
};

export default LogoutModal;

const styles = StyleSheet.create({

    modalbox: {
        paddingHorizontal: 20,
        paddingBottom: 30,
        backgroundColor: colors.white,
        borderRadius: 10,
        alignItems: 'center'
    },
    iconBox: {
        width: 85,
        height: 85,
        borderRadius: 45,
        backgroundColor: colors.white,
        marginTop: -42.5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontFamily: fonts.Inter_Bold,
        fontSize: 26,
        color: colors.textColor1,
        textAlign: 'center',
        marginVertical: 10,
    },
    message: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 14,
        color: colors.textColor2,
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    btnRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    }


});