import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../auth/LoginScreen';
import TeacherLogin from '../screens/TeacherLogin';
import TeacherDashboard from '../screens/TeacherDashboard';
import SecurePdfScreen from '../screens/SecurePdfScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="TeacherLogin"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="TeacherLogin" component={TeacherLogin} />
        <Stack.Screen name="TeacherDashboard" component={TeacherDashboard} />
        <Stack.Screen name="SecurePdf" component={SecurePdfScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;