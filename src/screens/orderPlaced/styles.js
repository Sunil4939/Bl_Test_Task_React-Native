import { StyleSheet } from "react-native";
import { colors, fonts } from '../../config'

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    image: {
        width: 200,
        height: 200,
        marginBottom: 20,
    },
    title: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 18,
        color: colors.textColor1,
        marginBottom: 40,
    },
})