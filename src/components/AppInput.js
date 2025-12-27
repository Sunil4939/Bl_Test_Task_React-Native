import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  Text,
  TouchableOpacity,
  Image,
  I18nManager,
} from 'react-native';
import {colors, fonts} from '../config';

const AppTextInput = ({
  inputTextLabel,
  showVerticalLine,
  viewStyle,
  textInputStyle,
  onChangeText,
  editable,
  value,
  textAlignVertical,
  autoCapitalize,
  rightIcon,
  rightIconPress,
  onRefs,
  secureTextEntry,
  placeholder,
  keyboardType,
  inputLabelmarginHorizontal,
  multiline,
  numberOfLines,
  labelStyle,
  maxLength,
  optional,
  rightIconStyle,
  rightIconViewStyle,
  onPress,
  ...props
}) => {
  return (
    <View>
      <View style={styles.labelContiner}>
        {inputTextLabel && (
          <Text
            style={[
              {
                ...styles.labelText,
                textAlign: 'left',
                marginHorizontal:
                  inputLabelmarginHorizontal && inputLabelmarginHorizontal,
              },
              labelStyle,
            ]}>
            {inputTextLabel && inputTextLabel}
            {optional ? ' (Optional)' : ' *'}
          </Text>
        )}
      </View>

      <View onTouchStart={onPress} style={[styles.contentView, viewStyle, {flexDirection: 'row'}]}>
        <TextInput
          {...props}
          placeholder={placeholder}
          secureTextEntry={secureTextEntry}
          style={[styles.textInput, textInputStyle]}
          ref={inputRef => {
            onRefs && onRefs(inputRef);
          }}
          autoCorrect={false}
          placeholderTextColor={colors.textColor2}
          keyboardType={keyboardType}
          multiline={multiline ? true : false}
          numberOfLines={numberOfLines}
          onChangeText={onChangeText}
          autoCapitalize={keyboardType == "email-address" ? 'none' : "sentences"}
          textAlignVertical={textAlignVertical}
          editable={editable}
          value={value}
          caretHidden={false}
          maxLength={maxLength}
        />

        {rightIcon && (
          <TouchableOpacity
            onPress={rightIconPress}
            style={[
              rightIconViewStyle,
              {
                borderLeftColor: '#D6D6D6',
                borderLeftWidth:
                  showVerticalLine && showVerticalLine == true ? 1 : 0,
              },
            ]}>
            <Image
              source={rightIcon && rightIcon}
              style={[styles.rightIconImage, rightIconStyle]}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contentView: {
    flexDirection: 'row',
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 5,
    borderColor: colors.borderColor,
    borderWidth: 1,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
  },
  textInput: {
    flex: 1,
    height: 46,
    fontSize: 14,
    color: colors.textColor1,
    fontFamily: fonts.Inter_Medium,
  },
  eyeIcon: {
    height: 40,
    width: 40,
    // marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelContiner: {
    marginTop: 10,
  },
  labelText: {
    fontFamily: fonts.Inter_Regular,
    color: colors.textColor2,
    fontSize: 12,
  },
  rightIconImage: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
    marginLeft: 7,
    tintColor: '#ACB5BB',
  },
});

export default AppTextInput;
