import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, fonts, sizes } from "../config";

const AppButton = ({
  buttonStyle,
  textStyle,
  text,
  onPress,
  disabled,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, buttonStyle]}
    >
      <Text style={[styles.text, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    height: 40,
    backgroundColor: colors.buttonColor,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    // marginVertical: 10,
    borderWidth: 1,
    borderColor: colors.basecolor,
    // elevation: 7,
    // shadowOffset: { width: 2, height: 4 },
    // shadowOpacity: 1,
    // shadowColor: 'rgba(255, 122, 0, 0.3)'
  },
  text: {
    color: colors.white,
    fontSize: 15,
    fontFamily: fonts.Inter_SemiBold,
  },

});

export default AppButton;
