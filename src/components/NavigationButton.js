import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Icons from './Icons'
import { colors, fonts, images, sizes } from '../config'

const NavigationButton = ({ title, icon, onPress, showBorder }) => {
    return (
        <TouchableOpacity activeOpacity={0.6} onPress={onPress} style={[styles.btn, showBorder == false && {borderBottomWidth: 0}]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', columnGap: 10, }}>
                <Icons src={icon} size={24} color={colors.textColor2} />
                <Text style={styles.title}>{title}</Text>
            </View>
             <Icons src={images.right} size={20} />
        </TouchableOpacity>
    )
}

export default NavigationButton

const styles = StyleSheet.create({
    btn: {
        width: '100%',
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: colors.borderColor,
        // paddingHorizontal: 16,
    },
    title: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 15,
        color: colors.textColor1,
    },
})