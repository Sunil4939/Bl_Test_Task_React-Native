import { StyleSheet } from "react-native";
import { colors, fonts, constant } from "../../config";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },

    checkRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
    },
    title: {
        fontFamily: fonts.Inter_Bold,
        fontSize: 26,
        color: colors.textColor1,
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 5,
    },
    already: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 12,
        color: colors.textColor2,
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    text: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 12,
        color: colors.textColor2,
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 20,
    },
    remberView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        columnGap: 5,
    },
    rembMeText: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 12,
        color: colors.textColor2,
    },
    checkView: {
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
        borderWidth: 1.5,
        borderRadius: 2,
        borderColor: colors.textColor2,
        marginRight: 7,
    },
    boxcheckimg: {
        width: 13,
        height: 13,
        resizeMode: 'contain',
        // tintColor: colors.textColor2
    },
    label: {
        fontFamily: fonts.Inter_Regular,
        color: colors.textColor2,
        fontSize: 12,
        marginTop: 10,
    },
    // gender
    genderRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 5
    },
    genderBox: {
        width: "45%",
        height: 46,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.borderColor,
        alignItems: 'center',
        justifyContent: 'center',
    },
    genderIcon: {
        width: 24,
        height: 24,
        marginRight: 3,
    },

    uploadBox: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignSelf: 'center',
        marginVertical: 30,
        borderRadius: 120,
        overflow: 'hidden'
    },
    resendText: {
        fontFamily: fonts.Inter_Regular,
        color: colors.textColor2,
        fontSize: 12,
        textAlign: 'center',
        marginVertical: 30,
    },

    // verification
    pinCodeContainer: {
        width: 62,
        height: 48,
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderWidth: 1,
        borderColor: '#EFF0F6',
    },
    focusedPinCodeContainerStyle: {
        width: 62,
        height: 48,
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderWidth: 1,
        // borderColor: '#EFF0F6',
        borderColor: colors.basecolor,
    },

    containerStyle: {
        alignSelf: 'center',
        marginTop: 5,
    },

    pinCodeTextStyle: {
        fontFamily: fonts.Inter_SemiBold,
        fontSize: 18,
        color: colors.textColor1,
    },




})