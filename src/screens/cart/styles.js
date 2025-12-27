import { StyleSheet } from "react-native";
import { colors, constant, fonts } from "../../config";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },

    card: {
        borderWidth: 1,
        borderColor: colors.borderColor,
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 15,
        flexDirection: 'row',
        // columnGap: 10,
        justifyContent: 'space-between',
    },
    image: {
        width: 90,
        height: 90,
        borderRadius: 10,
    },
    titleRow: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        //  borderWidth: 1,
    },
    title: {
        width: "60%",
        fontFamily: fonts.Inter_Medium,
        fontSize: 14,
        color: colors.textColor1,
        height: 40,
        // borderWidth: 1,
    },
    priceRow: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        //  borderWidth: 1,
    },
    price: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 14,
        color: colors.textColor1,
    },
    row: {
        width: '45%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // columnGap: 10,
        borderWidth: 1,
        borderRadius: 6,
        borderColor: colors.borderColor,
        paddingHorizontal: 10,
        // paddingVertical: 10,
        height: 40,
    },
    qty: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 14,
        color: colors.textColor1,
    },


    emptyBox: {
        flex: 1,
        height: constant.height * .8,
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    emptyImage: {
        width: 200,
        height: 200,
        marginBottom: 10,
    },
    emptyText: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 14,
        color: colors.textColor1,
        marginBottom: 100,
    },
    summaryTitle: {
        fontFamily: fonts.Inter_SemiBold,
        fontSize: 15,
        color: colors.textColor1,
    },
    summaryBox: {
        borderWidth: 1,
        borderRadius: 10,
        borderColor: colors.borderColor,
        paddingHorizontal: 10,
        paddingVertical: 15,
        rowGap: 10,
        marginBottom: 20,
    },
    row1: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',

    },
    key: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 14,
        color: colors.textColor2,
    },
    value: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 14,
        color: colors.textColor1,
    },
    address: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 13,
        color: colors.textColor2,
    },
    phone: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 13,
        color: colors.textColor2,
    },
})