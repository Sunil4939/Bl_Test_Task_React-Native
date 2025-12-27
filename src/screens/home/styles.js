const { StyleSheet, Platform } = require("react-native");
const { constant, colors, fonts } = require("../../config");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS == 'ios' ? 55 : 60,
    paddingHorizontal: 16,
  },
  userRow: {
    flexDirection: 'row',
    columnGap: 15,
  },
  hi: {
    fontFamily: fonts.Inter_Medium,
    fontSize: 14,
    color: colors.textColor1,
    marginBottom: 2,
  },
  address: {
    fontFamily: fonts.Inter_Regular,
    fontSize: 12,
    color: colors.textColor1,
  },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.borderColor,
    backgroundColor: colors.white,
    marginTop: 20,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    height: 45,
  },
});
