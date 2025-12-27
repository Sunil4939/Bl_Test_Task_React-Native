import { StyleSheet } from "react-native";
import {colors, fonts} from '../../config'

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: 16,
    },
    box: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    codBtn: {
        width: '100%',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: colors.borderColor,
        paddingHorizontal: 14,
        paddingVertical: 10,
        columnGap: 10,
        flexDirection: "row",
        alignItems: 'center',
    },
    radio: {
        borderRadius: 50,
        borderColor: colors.borderColor,
        borderWidth: 1,
        padding: 3,
        backgroundColor: colors.white,
    },
    innerRadio: {
        width: 10,
        height: 10,
        borderRadius: 50,
        backgroundColor: colors.white,
    },
    codText: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 14,
        color: colors.textColor1,
    },
})