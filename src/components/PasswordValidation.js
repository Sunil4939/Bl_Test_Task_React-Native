import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import AppImage from './AppImage';
import * as Progress from 'react-native-progress';
import { colors, constant, fonts, images, sizes } from '../config';
import Icons from './Icons';

const PasswordValidation = ({ password, onError }) => {

    const [progressPercentage, setProgressPercentage] = useState(0);
    const [hasUppercase, setHasUppercase] = useState(false);
    const [hasLowercase, setHasLowercase] = useState(false);
    const [hasDigit, setHasDigit] = useState(false);
    const [hasSpecialChar, setHasSpecialChar] = useState(false);
    const [isValidLength, setIsValidLength] = useState(false);

    useEffect(() => {
        onChangePassword(password)
    }, [password])

    const onChangePassword = (text) => {
        const minLengthRegex = /^.{8,}$/; // Checks for minimum 8 characters
        const lowercaseRegex = /[a-z]/; // Checks for lowercase letters
        const uppercaseRegex = /[A-Z]/; // Checks for uppercase letters
        const digitRegex = /\d/; // Checks for digits
        const specialCharRegex = /[@#$!%*?&]/; // Checks for special characters
        // Validate each condition
        const isValidLength = minLengthRegex.test(text);
        const hasLowercase = lowercaseRegex.test(text);
        const hasUppercase = uppercaseRegex.test(text);
        const hasDigit = digitRegex.test(text);
        const hasSpecialChar = specialCharRegex.test(text);
        let progress = 0;
        // Reset the state for visual feedback
        setHasDigit(false);
        setHasLowercase(false);
        setHasUppercase(false);
        setHasSpecialChar(false);
        setIsValidLength(false);

        // Calculate progress based on password validity
        if (hasLowercase) {
            progress += 0.2;
            setHasLowercase(true);
        }
        if (hasUppercase) {
            progress += 0.2;
            setHasUppercase(true);
        }
        if (hasDigit) {
            progress += 0.2;
            setHasDigit(true);
        }
        if (hasSpecialChar) {
            progress += 0.2;
            setHasSpecialChar(true);
        }
        if (isValidLength) {
            progress += 0.2;
            setIsValidLength(true);
        }
        // Ensure progress doesn't exceed 100%
        progress = Math.min(progress, 1);
        // Set the progress percentage and password value
        setProgressPercentage(progress);
        onError && onError(progress == 1 ? false : true)
        // setPassword(text);
    };
    
    return (
        <View style={{ marginTop: 15, marginBottom: 10, }}>
            <Progress.Bar
                color={colors.basecolor}
                borderColor={"#EDECEF"}
                unfilledColor={"#EDECEF"}
                borderWidth={0}
                borderRadius={10}
                progress={progressPercentage}
                width={constant.width - 40}
            />

            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10,
                }}>
                <View style={{
                    width: 16, height: 16, alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16, backgroundColor: isValidLength ? colors.green : "#EDECEF"
                }}>
                    <Icons src={images.check} size={10} />
                </View>
                <Text
                    style={{
                        fontFamily: fonts.Inter_Regular,
                        fontSize: 12,
                        color: colors.textColor1,
                        lineHeight: 18,
                        marginLeft: 10,
                        width: '90%',
                        textAlign: 'left',
                    }}>
                    At least 8–16 characters
                </Text>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10,
                }}>
                <View style={{
                    width: 16, height: 16, alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16, backgroundColor: hasUppercase ? colors.green : "#EDECEF"
                }}>
                    <Icons src={images.check} size={10} />
                </View>
                <Text
                    style={{
                        fontFamily: fonts.Inter_Regular,
                        fontSize: 12,
                        color: colors.textColor1,
                        lineHeight: 18,
                        marginLeft: 10,
                        width: '90%',
                        textAlign: 'left',
                    }}>
                    At least one uppercase letter (A-Z)
                </Text>
            </View>

            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10,
                }}>
                <View style={{
                    width: 16, height: 16, alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16, backgroundColor: hasLowercase ? colors.green : "#EDECEF"
                }}>
                    <Icons src={images.check} size={10} />
                </View>
                <Text
                    style={{
                        fontFamily: fonts.Inter_Regular,
                        fontSize: 12,
                        color: colors.textColor1,
                        lineHeight: 18,
                        marginLeft: 10,
                        width: '90%',
                        textAlign: 'left',
                    }}>
                    At least one lowercase letter (a-z)
                </Text>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10,
                }}>
                <View style={{
                    width: 16, height: 16, alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16, backgroundColor: hasDigit ? colors.green : "#EDECEF"
                }}>
                    <Icons src={images.check} size={10} />
                </View>
                <Text
                    style={{
                        fontFamily: fonts.Inter_Regular,
                        fontSize: 12,
                        color: colors.textColor1,
                        lineHeight: 18,
                        marginLeft: 10,
                        width: '90%',
                        textAlign: 'left',
                    }}>
                    Numbers: Include at least one digit (0-9)
                </Text>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 10,
                }}>
                <View style={{
                    width: 16, height: 16, alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 16, backgroundColor: hasSpecialChar ? colors.green : "#EDECEF"
                }}>
                    <Icons src={images.check} size={10} />
                </View>
                <Text
                    style={{
                        fontFamily: fonts.Inter_Regular,
                        fontSize: 12,
                        color: colors.textColor1,
                        lineHeight: 18,
                        marginLeft: 10,
                        width: '90%',
                        textAlign: 'left',
                    }}>
                    Special Characters: Add @, #, $, %, etc.
                </Text>
            </View>
        </View>
    )
}

export default PasswordValidation