import DeviceInfo, { getUniqueId } from 'react-native-device-info';
import { PermissionsAndroid, Platform } from 'react-native';
// import messaging from "@react-native-firebase/messaging"


export default getDeviceInfo = async res => {
  try {
   
    res &&
      res({
        deviceId: await getUniqueId(),
        buildNumber: await DeviceInfo.getBuildNumber(),
        // "fcmToken": await messaging().getToken(),
        fcmToken: '',
        deviceName: await DeviceInfo.getDeviceName(),
        OSVersion: await DeviceInfo.getSystemVersion(),
        deviceOS: Platform.OS,
        // time_zone: await RNLocalize?.getTimeZone(),
      });
  } catch (error) {
    console.error('DeviceInfo Error:', error);
  }
};
