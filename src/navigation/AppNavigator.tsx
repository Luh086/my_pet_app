import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AuthGate from '../screens/AuthGate';
import SignUpScreen from '../screens/SignUpScreen';
import PetsListScreen from '../screens/PetsListScreen';
import PetFormScreen from '../screens/PetFormScreen';

export type RootStackParamList = {
  Gate: undefined;
  Login: undefined;
  Home: undefined;
  SignUp: undefined;
  PetsList: undefined;
  PetForm: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Gate" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Gate" component={AuthGate} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="PetsList" component={PetsListScreen} />
        <Stack.Screen name="PetForm" component={PetFormScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

