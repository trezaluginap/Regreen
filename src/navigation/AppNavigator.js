import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {WasteProvider} from '../contexts/WasteContext'; // Mengimpor WasteProvider dari contexts/WasteContext
import LoginPage from '../screens/LoginPage'; // Mengimpor LoginPage dari src/screens
import RegisterPage from '../screens/RegisterPage'; // Mengimpor RegisterPage dari src/screens
import LandingPage from '../screens/LandingPage';
import HomeScreen from '../screens/HomeScreen';
import WasteManagementScreen from '../screens/WasteManagementScreen';
import RecycleZoneScreen from '../screens/RecycleZoneScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <WasteProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="LandingPage">
          <Stack.Screen
            name="LandingPage"
            component={LandingPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Login"
            component={LoginPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Register"
            component={RegisterPage}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="HomeScreen"
            component={HomeScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="WasteManagementScreen"
            component={WasteManagementScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="RecycleZoneScreen"
            component={RecycleZoneScreen}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </WasteProvider>
  );
};

export default AppNavigator;
