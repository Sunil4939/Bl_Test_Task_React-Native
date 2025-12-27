import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { colors, fonts, images, routes } from "../config";
import { Platform, Text } from "react-native";
import Icons from "../components/Icons";
import Home from "../screens/home";
import Cart from "../screens/cart";
import Product from "../screens/product";
import Profile from "../screens/profile";
import styles from './styles'


const Tab = createBottomTabNavigator();

const TabNavigation = ({ navigation, }) => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarStyle: {
                    backgroundColor: colors.white,
                    height: Platform.OS === 'ios' ? 80 : 60,
                    paddingTop: 5,
                    paddingBottom: Platform.OS === 'android' ? 10 : 0, // 👈 add padding
                    borderTopWidth: 0,
                    elevation: 0,
                    shadowOpacity: 0, // Removes shadow (elevation) on iOS
                    shadowColor: 'transparent', // Ensures no shadow color
                    shadowOffset: { height: 0 },
                },
                tabBarActiveTintColor: colors.basecolor,
                tabBarInactiveTintColor: colors.gray6A,
                tabBarLabelStyle: styles.labelStyle,
                tabBarHideOnKeyboard: true,
                animation: 'none',
                headerShown: false
            })}
        >
            <Tab.Screen name={routes.HOME} component={Home}
                options={() => ({
                    lazy: true,
                    tabBarLabel: "Home",
                    tabBarIcon: ({ color, focused }) => <Icons src={images.home1} size={24} color={color} />,
                })}
            />

            <Tab.Screen name={routes.PRODUCT} component={Product}
                options={() => ({
                    lazy: true,
                    tabBarLabel: "Product",
                    tabBarIcon: ({ color, focused }) => <Icons src={images.productIcon} size={24} color={color} />,
                })}
            />
            <Tab.Screen name={routes.CART} component={Cart}
                options={() => ({
                    lazy: true,
                    tabBarLabel: "Cart",
                    tabBarIcon: ({ color, focused }) => <Icons src={images.cart1} size={24} color={color} />,
                })}
            />
            <Tab.Screen name={routes.PROFILE} component={Profile}
                options={() => ({
                    lazy: true,
                    tabBarLabel: "Profile",
                    tabBarIcon: ({ color, focused }) => <Icons src={images.profile1} size={24} color={color} />
                })}
            />

        </Tab.Navigator >
    )
}

export default TabNavigation
