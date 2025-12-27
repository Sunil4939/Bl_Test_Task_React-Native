import { StyleSheet } from "react-native";
import { colors, fonts } from "../../config";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    profile: {
        width: 100,
        height: 100,
        alignSelf: 'center'
    },
    name: {
        fontFamily: fonts.Inter_Medium,
        fontSize: 16,
        color: colors.textColor1,
        textAlign: 'center',
        marginTop: 10,
    },
    email: {
        fontFamily: fonts.Inter_Regular,
        fontSize: 13,
        color: colors.textColor1,
        textAlign: 'center',
        marginBottom: 30,
    },
})