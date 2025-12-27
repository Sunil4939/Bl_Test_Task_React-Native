import React, { useEffect } from 'react';
import { I18nManager, StatusBar, View } from 'react-native';
import RootNavigation from './src/navigation/RootNavigation';
import { colors, fonts, } from './src/config';
import { Provider } from 'react-redux';
import Apploader from './src/components/AppLoader';
import NoInternet from './src/components/NoInternet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast, { ErrorToast, SuccessToast } from 'react-native-toast-message';
import { store } from './src/redux/store';

const App = () => {
 
  const toastConfig = {
    custom: ({ text1 }) => (
      <View
        style={{
          borderRadius: 12,
          padding: 16,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.white,
        }}
      >
        <Text
          style={{
            fontFamily: fonts.AvenirRegular,
            fontSize: 14,
            lineHeight: 20,
            color: colors.textColor1,
          }}
        >
          {text1}
        </Text>
      </View>
    ),
    error: props => (
      <ErrorToast
        {...props}
        text1Style={{
          fontFamily: fonts.AvenirRegular,
          fontSize: 14,
          lineHeight: 20,
          color: colors.textColor1,
        }}
        text1NumberOfLines={4}
      />
    ),
    success: props => (
      <SuccessToast
        {...props}
        text1Style={{
          fontFamily: fonts.AvenirRegular,
          fontSize: 14,
          lineHeight: 20,
          color: colors.textColor1,
        }}
        text1NumberOfLines={4}
      />
    ),
  };

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar
          barStyle={'dark-content'}
          backgroundColor={'transparent'}
          translucent
        />
        <RootNavigation />
        <Apploader />
        <Toast
          config={toastConfig}
          autoHide={true}
          visibilityTime={1500}
          position="bottom"
        />
        <NoInternet />
      </GestureHandlerRootView>
    </Provider>
  );
};

export default App;
