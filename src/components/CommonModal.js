import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { asyncKeys, colors, fonts, images, routes, sizes } from '../config';
import AppButton from './AppButton';
import Icons from './Icons';

const CommonModal = ({
    visible,
    onChangeVisible,
    onPress,
    image,
    title,
    subTitle
}) => {

    return (
        <Modal
            isVisible={visible}
        >
            <View style={styles.modalbox}>
                <View style={styles.iconBox}>
                    <Icons src={image} size={54} />
                </View>
                <Text style={styles.title}>{title}</Text>

                <Text style={styles.message}>{subTitle}</Text>

                <View style={styles.btnRow}>
                    <AppButton text={'No'} buttonStyle={{ backgroundColor: colors.white, width: '48%' }} textStyle={{ color: colors.basecolor }} onPress={() => onChangeVisible(false)} />
                    <AppButton text={'Yes'} buttonStyle={{ width: '48%' }} onPress={onPress} />
                </View>

            </View>
        </Modal>
    );
};

export default CommonModal;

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