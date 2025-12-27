import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  I18nManager,
  Platform,
  StatusBar,
} from 'react-native';
import { colors, fonts, images, constant } from '../config';
import { useNavigation } from '@react-navigation/native';

const AppHeader = ({
  title = '',
  rightimg,
  onRightPress,
  onPress,
  tintColor,
  color,
  backgroundColor,
  rightImageStyle,
  containerStyle,
  viewHeight,
  leftImageEnabled = true,
  backButtonStyle,
  renderRightComponent = () => { },
}) => {
  const navigation = useNavigation();

  return (
    <View
      style={[
        styles.container,
        // { height: viewHeight ? viewHeight : 60 },
        {
          backgroundColor: backgroundColor ? backgroundColor : 'transparent',
        },
        containerStyle,
      ]}
    >
      {leftImageEnabled && (
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => (onPress ? onPress() : navigation.goBack())}
          style={[
            styles.backBtn, backButtonStyle
          ]}
        >
          <Image
            source={images.backIcon}
            style={[
              styles.backimgStyle,
              { tintColor: tintColor ? '#fff' : colors.black },
            ]}
          />
        </TouchableOpacity>
      )}

      <View
        style={[{
          justifyContent: 'center',
          flex: 1,
          // marginLeft: 10,
        }]}
      >
        <Text
          style={[
            styles.textStyle,
            { color: color ? '#fff' : colors.textColor1 },
          ]}
        >
          {title}
        </Text>
      </View>

      {rightimg && (
        <TouchableOpacity activeOpacity={0.6} onPress={onRightPress}>
          <Image
            source={rightimg}
            style={[styles.rightimgStyle, rightImageStyle]}
          />
        </TouchableOpacity>
      )}
      {renderRightComponent()}
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    // height: 60,
    // paddingHorizontal: 15,
    alignItems: 'center',
    paddingTop: Platform.OS == 'ios' ? 60 : 50,
    paddingBottom: 15,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    columnGap: 10,
  },
  textStyle: {
    // flex:1,
    fontFamily: fonts.Inter_Medium,
    color: colors.textColor1,
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
    // width: '90%',
  },
  backBtn: {
    borderRadius: 40,
    borderColor: colors.borderColor,
    // borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backimgStyle: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    transform: [{ rotate: I18nManager.isRTL ? '180deg' : '0deg' }],
  },

  rightimgStyle: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
});
