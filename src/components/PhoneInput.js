import React, {useState, useEffect, useCallback, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
  Dimensions,
  Platform,
  Alert,
  I18nManager,
} from 'react-native';
import CountryPicker, {
  getCallingCode,
  DARK_THEME,
  DEFAULT_THEME,
  CountryModalProvider,
  Flag,
} from 'react-native-country-picker-modal';
import {colors, fonts, images, sizes} from '../config';
import countryPhoneCodes from '../config/country_phone_codes.json';

const {width: viewportWidth, height: viewportHeight} = Dimensions.get('window');

function wp(percentage) {
  const value = (percentage * viewportWidth) / 100;
  return Math.round(value);
}
function hp(percentage) {
  const value = (percentage * viewportHeight) / 100;
  return Math.round(value);
}

const PhoneInput = ({
  defaultCode = 'IN',
  defaultValue = '',
  value = '',
  disabled: propDisabled = false,
  onChangeCountry,
  onChangeText,
  onChangeFormattedText,
  withShadow,
  withDarkTheme,
  codeTextStyle,
  textInputProps,
  textInputStyle,
  autoFocus,
  placeholder = 'Phone Number',
  disableArrowIcon,
  flagButtonStyle,
  containerStyle,
  textContainerStyle,
  countryPickerProps = {},
  filterProps = {},
  countryPickerButtonStyle,
  layout = 'first',
  label,
  error,
  onBlur,
  onchangeError,
  showCode = true,
  optional,
  labelStyle,
  onRefs,
}) => {
  const [code, setCode] = useState('91');
  const [number, setNumber] = useState(value || defaultValue);
  const [modalVisible, setModalVisible] = useState(false);
  const [countryCode, setCountryCode] = useState(defaultCode || '');
  const [disabled, setDisabled] = useState(propDisabled);
  const [onFocus, setOnFocus] = useState(false);
  const [phoneError, setPhoneError] = useState('');

  // Handle prop updates
  useEffect(() => {
    if (value !== undefined && value !== number) {
      setNumber(value);
    }
    if (propDisabled !== disabled) {
      setDisabled(propDisabled);
    }
  }, [value, propDisabled]);

  useEffect(() => {
    validatePhoneNumber();
  }, [number, code]);

  // console.log("countryPhoneCodes : ", countryPhoneCodes)

  // Fetch calling code based on the default country code
  useEffect(() => {
    const fetchCallingCode = async () => {
      if (defaultCode) {
        const fetchedCode = await getCallingCode(defaultCode);
        setCode(fetchedCode);
      }
    };
    fetchCallingCode();
  }, [defaultCode]);

  const validatePhoneNumber = () => {
    // if (!code || !number) {
    //     Alert.alert('Error', 'Please enter both country code and phone number');
    //     return;
    // }

    const countryRule = countryPhoneCodes.find(item => item.phone === code);

    if (typeof countryRule?.phoneLength == 'object') {
      const minLength = Math.min(...countryRule.phoneLength);
      const maxLength = Math.max(...countryRule.phoneLength);

      if (
        number?.replace(/\D/g, '')?.length >= minLength &&
        number?.length <= maxLength
      ) {
        onchangeError && onchangeError(false);
        setPhoneError('');
      } else if (number) {
        onchangeError && onchangeError(true);
        setPhoneError(
          `Phone number must be between ${minLength} and ${maxLength} digits`,
        );
      }
    } else {
      if (number?.replace(/\D/g, '')?.length == countryRule?.phoneLength) {
        onchangeError && onchangeError(false);
        setPhoneError('');
      } else if (number) {
        onchangeError && onchangeError(true);
        setPhoneError(
          `Phone number must be ${countryRule?.phoneLength} digits`,
        );
      }
    }
  };

  const handleSelect = country => {
    setCountryCode(country.cca2);
    setCode(country.callingCode[0]);

    if (onChangeCountry) {
      onChangeCountry(country);
      setNumber(number?.replace(/\D/g, ''));
    }
    if (onChangeFormattedText) {
      onChangeFormattedText(
        country.callingCode[0] ? `+${country.callingCode[0]}${number}` : number,
      );
    }
  };

  const handleChangeText = text => {
    setNumber(text);

    if (onChangeText) {
      onChangeText(text);
    }
    if (onChangeFormattedText) {
      onChangeFormattedText(text.length > 0 ? `+${code}${text}` : text);
    }
  };

  const renderDropdownImageComponent = () => {
    return (
      <Image
        source={images.down}
        resizeMode="contain"
        style={styles.dropDownImage}
      />
    );
  };

  const renderFlagButton = props => {
    if (layout === 'first') {
      return (
        <Flag
          countryCode={countryCode}
          flagSize={props.flagSize || DEFAULT_THEME.flagSize}
        />
      );
    }
    return <View />;
  };


  return (
    <CountryModalProvider>
      {label && (
        <Text style={[styles.label, labelStyle]}>
          {label}
          {optional ? ' (optional)' : ' *'}
        </Text>
      )}
      <View
        style={[
          styles.container,
          withShadow ? styles.shadow : {},
          containerStyle || {},
        ]}>
        <TouchableOpacity
          style={[
            styles.flagButtonView,
            layout === 'second' ? styles.flagButtonExtraWidth : {},
            flagButtonStyle || {},
            countryPickerButtonStyle || {},
          ]}
          disabled={disabled}
          onPress={() => setModalVisible(true)}>
          <CountryPicker
            onSelect={handleSelect}
            withEmoji
            withFilter
            withFlag
            filterProps={filterProps}
            countryCode={countryCode}
            withCallingCode
            // disableNativeModal={disabled}
            visible={modalVisible}
            theme={withDarkTheme ? DARK_THEME : DEFAULT_THEME}
            // renderFlagButton={renderFlagButton}
            onClose={() => setModalVisible(false)}
            {...countryPickerProps}
          />

          {code && layout === 'second' && showCode && (
            <Text
              style={[styles.codeText, codeTextStyle || {}]}>{`+${code}`}</Text>
          )}
          {!disableArrowIcon && renderDropdownImageComponent()}
        </TouchableOpacity>
        <View style={[styles.textContainer, textContainerStyle || {}]}>
          {code && layout === 'first' && showCode && (
            <Text
              style={[styles.codeText, codeTextStyle || {}]}>{`+${code}`}</Text>
          )}
          <TextInput
            ref={inputRef => {
              onRefs && onRefs(inputRef);
            }}
            style={[styles.numberText, textInputStyle || {}]}
            placeholder={placeholder}
            placeholderTextColor={colors.textColor2}
            // onChangeText={handleChangeText}
            onChangeText={text => handleChangeText(text?.replace(/\D/g, ''))}
            value={number}
            // value={parsePhoneNumberFromString(`${number}`, countryCode)?.formatInternational()}
            editable={!disabled}
            selectionColor="black"
            keyboardAppearance={withDarkTheme ? 'dark' : 'default'}
            keyboardType="number-pad"
            onBlur={() => {
              setOnFocus(false), validatePhoneNumber(), onBlur;
            }}
            onFocus={() => setOnFocus(true)}
            maxLength={15}
            {...textInputProps}
          />
        </View>
      </View>
    </CountryModalProvider>
  );
};

export default PhoneInput;

const styles = StyleSheet.create({
  label: {
    fontFamily: fonts.Inter_Regular,
    color: colors.textColor2,
    fontSize: 12,
    marginBottom: 5,
    marginTop: 10,
  },

  container: {
    width: '100%',
    height: 46,
    backgroundColor: 'white',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.borderColor,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 5,
  },
  flagButtonView: {
    width: wp(20),
    height: '100%',
    minWidth: 32,
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    borderRightColor: colors.borderColor,
    borderRightWidth: 1,
  },
  flagButtonExtraWidth: {
    width: wp(23),
  },
  shadow: {
    shadowColor: 'rgba(0,0,0,0.4)',
    shadowOffset: {
      width: 1,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
  },
  dropDownImage: {
    height: 14,
    width: 12,
    tintColor: colors.textColor2,
  },
  textContainer: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  codeText: {
    fontFamily: fonts.Inter_Regular,
    fontSize: 12,
    marginRight: 10,
    color: colors.black,
  },
  numberText: {
    fontFamily: fonts.Inter_Regular,
    fontSize: 12,
    color: colors.black,
    flex: 1,
    height: 46,
  },
});
