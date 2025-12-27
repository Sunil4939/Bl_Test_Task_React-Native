// import messaging from '@react-native-firebase/messaging';
import { Alert, Platform } from 'react-native';
// import notifee, { AndroidImportance } from '@notifee/react-native';
import { check, request, PERMISSIONS, RESULTS, requestMultiple, requestNotifications } from 'react-native-permissions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { asyncKeys, routes } from '../config';
import { goToRoute } from './NavigationRef';

export async function requestUserPermission() {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
    console.log('enabled :', enabled);
    getFcmToken();
  }
}

const getFcmToken = async () => {
  try {
    // First, request permission (optional but recommended)
    await messaging().requestPermission();

    // Register the device for remote messages
    await messaging().registerDeviceForRemoteMessages();

    const token = await messaging().getToken();
    console.log('fcm token:', token);
  } catch (error) {
    console.log('error in creating token: ', error);
  }
};

export async function onDisplayNotification(data) {
  // Request permissions (required for iOS)

  if (Platform.OS == 'ios') {
    await notifee.requestPermission();
  }

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'default',
    // id: data?.data?.id,
    name: 'channel_name',
    sound: 'default',
    importance: AndroidImportance.HIGH,
  });

  console.log('channel', channelId);
  // Display a notification
  await notifee.displayNotification({
    title: data?.notification?.title,
    body: data?.notification?.body,
    android: {
      channelId,
    },
  });
}

export async function notificationListeners() {
  //  background message handler
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
  });

  //foreground  message handler
  const unsubscribe = messaging().onMessage(async remoteMessage => {
    console.log('A new FCM message arrived!', remoteMessage);
    onDisplayNotification(remoteMessage);
    handleSetBadge(remoteMessage?.notification?.ios?.badge)

  });

  const handleSetBadge = async (count) => {
    await notifee.setBadgeCount(count);
  };

  messaging().onNotificationOpenedApp(remoteMessage => {
    console.log(
      'Notification caused app to open from background state:',
      remoteMessage,
    );
    
    // if(remoteMessage) {
    //   setTimeout(() => {
    //     goToRoute(routes.NOTIFICATION);
    //   }, 1200);
    // }
   
  });

  // Check whether an initial notification is available
  messaging()
    .getInitialNotification()
    .then(remoteMessage => {
      if (remoteMessage) {
        console.log(
          'Notification caused app to open from quit state:',
          remoteMessage.notification,
        );
      }
    });
  return unsubscribe;

}

export const requestNotificationPermission = async () => {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    const result = await check(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);

    if (result !== RESULTS.GRANTED) {
      const requestResult = await request(PERMISSIONS.ANDROID.POST_NOTIFICATIONS);

      if (requestResult === RESULTS.GRANTED) {
        console.log('Notification permission granted');
      } else {
        console.log('Notification permission denied');
      }
    } else {
      console.log('Notification permission already granted');
    }
  }
};


// permissions
export const requestPermissions = async (res, showSettings) => {
  try {
   
    let notificationPermission = await requestNotifications(['alert', 'sound', 'badge']);
    console.log('notificationPermission : ', notificationPermission);

    const permissions = Platform.OS === 'ios'
      ? [
        PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      ]
      : [
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
        PERMISSIONS.ANDROID.ACCESS_BACKGROUND_LOCATION,
      ];


    if (permissions) {
      const response = await requestMultiple(permissions);

      let permissionDenied = false;

      for (const permission in response) {
        if (response[permission] === RESULTS.GRANTED) {
          console.log(`${permission} permission granted`);
          res && res(true);
        } else if (
          response[permission] === RESULTS.DENIED ||
          response[permission] === RESULTS.BLOCKED
        ) {
          permissionDenied = true;
          console.log(`${permission} permission denied or blocked`);
        }
      }

      // Show settings alert only once if any permission is denied or blocked
      if (permissionDenied) {
        res && res(false);
        // if(showSettings){
        //   openSettings();
        // }
      }
    }
  } catch (error) {
    console.log('Error requesting permissions:', error);
    // if (Platform.OS === 'android' && showSettings) {
    //   openSettings();
    // }
  }
};


clearBadgeCount
export const clearBadgeCount = async () => {
  try {
    await notifee.setBadgeCount(0); // Set badge count to zero
    console.log("Notification badge count cleared.");
  } catch (error) {
    console.error("Error clearing badge count:", error);
  }
};

// getBadgeCount
export const getBadgeCount = async () => {
  try {
    const count = await notifee.getBadgeCount();
    console.log("Current badge count:", count);
    return count;
  } catch (error) {
    console.error("Error getting badge count:", error);
    return 0;
  }
};

// setBadgeCount
export const setBadgeCount = async (count) => {
  try {
    await notifee.setBadgeCount(count);
    console.log("set badge count:", count);
  } catch (error) {
    console.error("Error set badge count:", error);
  }
};