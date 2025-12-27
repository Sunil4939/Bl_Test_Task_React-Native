const { StyleSheet } = require("react-native");
const { constant } = require("../../config");

export default StyleSheet.create({
  container: {
    width: constant.width,
    height: constant.height,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
  },
});
