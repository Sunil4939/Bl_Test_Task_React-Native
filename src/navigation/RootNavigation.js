import { View, Text, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { navigationRef } from '../utils/NavigationRef';
import { colors, constant, fonts, routes } from '../config';
import Splash from '../screens/splash';
import Login from '../screens/auth/Login'
import Register from '../screens/auth/Register'
import TabNavigation from './TabNavigation'
import OrderPlaced from '../screens/orderPlaced'
import Payment from '../screens/payment'


const Stack = createNativeStackNavigator();

const RootNavigation = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={routes.SPLASH} component={Splash} />
         <Stack.Screen name={routes.LOGIN} component={Login} />
        <Stack.Screen name={routes.APP_TABS} component={TabNavigation} />
      
        <Stack.Screen name={routes.REGISTER} component={Register} />
         <Stack.Screen name={routes.ORDER_PLACED} component={OrderPlaced} />
          <Stack.Screen name={routes.PAYMENT} component={Payment} />
      
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigation;
