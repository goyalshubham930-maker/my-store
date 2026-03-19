import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { restoreSession } from '@/redux/slices/authSlice';

import SplashScreen from '@/screens/auth/SplashScreen';
import OnboardingScreen from '@/screens/auth/OnboardingScreen';
import LoginScreen from '@/screens/auth/LoginScreen';
import SignupScreen from '@/screens/auth/SignupScreen';
import ForgotPasswordScreen from '@/screens/auth/ForgotPasswordScreen';

import HomeScreen from '@/screens/customer/HomeScreen';
import CartScreen from '@/screens/customer/CartScreen';
import ProfileScreen from '@/screens/customer/ProfileScreen';
import MyOrdersScreen from '@/screens/customer/MyOrdersScreen';
import ProductDetailsScreen from '@/screens/customer/ProductDetailsScreen';
import CategoryListingScreen from '@/screens/customer/CategoryListingScreen';
import ProductListingScreen from '@/screens/customer/ProductListingScreen';
import CheckoutScreen from '@/screens/customer/CheckoutScreen';
import AddressManagementScreen from '@/screens/customer/AddressManagementScreen';
import OrderSuccessScreen from '@/screens/customer/OrderSuccessScreen';
import OrderTrackingScreen from '@/screens/customer/OrderTrackingScreen';
import EditProfileScreen from '@/screens/customer/EditProfileScreen';
import WishlistScreen from '@/screens/customer/WishlistScreen';
import NotificationsScreen from '@/screens/customer/NotificationsScreen';

import DashboardHomeScreen from '@/screens/admin/DashboardHomeScreen';
import ManageCategoriesScreen from '@/screens/admin/ManageCategoriesScreen';
import ManageProductsScreen from '@/screens/admin/ManageProductsScreen';
import ManageOrdersScreen from '@/screens/admin/ManageOrdersScreen';
import ManageCustomersScreen from '@/screens/admin/ManageCustomersScreen';
import VendorProfileScreen from '@/screens/admin/VendorProfileScreen';
import AdminSettingsScreen from '@/screens/admin/AdminSettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function CustomerTabs() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        const map: any = { Home: 'home', Orders: 'receipt', Cart: 'cart', Profile: 'person' };
        return <Ionicons name={map[route.name]} size={size} color={color} />;
      }
    })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Orders" component={MyOrdersScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AdminTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Dashboard" component={DashboardHomeScreen} />
      <Tab.Screen name="Categories" component={ManageCategoriesScreen} />
      <Tab.Screen name="Products" component={ManageProductsScreen} />
      <Tab.Screen name="Orders" component={ManageOrdersScreen} />
      <Tab.Screen name="Customers" component={ManageCustomersScreen} />
      <Tab.Screen name="VendorProfile" component={VendorProfileScreen} />
      <Tab.Screen name="Settings" component={AdminSettingsScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const dispatch = useAppDispatch();
  const { user, bootstrapped } = useAppSelector((s) => s.auth);

  useEffect(() => { dispatch(restoreSession()); }, [dispatch]);
  if (!bootstrapped) return <SplashScreen />;

  return (
    <Stack.Navigator>
      {!user ? (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Main" component={user.role === 'customer' ? CustomerTabs : AdminTabs} options={{ headerShown: false }} />
          <Stack.Screen name="CategoryListing" component={CategoryListingScreen} />
          <Stack.Screen name="ProductListing" component={ProductListingScreen} />
          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} />
          <Stack.Screen name="AddressManagement" component={AddressManagementScreen} />
          <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
          <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen name="Wishlist" component={WishlistScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
