
import React from 'react';

import { StatusBar } from 'expo-status-bar';

import {
    SafeAreaProvider,
} from 'react-native-safe-area-context';

import {
    NavigationContainer,
} from '@react-navigation/native';

import {
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import { ChatProvider } from './context/ChatContext';

import StackNavigation from './screens/Stack';
import AllUsers from './screens/AllUsers';
import ImagePickerScreen from './screens/ImagePicker';
import CameraScreen from './screens/CameraScreen';
import RawCameraScreen from './screens/RawCameraScreen';

const Tab = createBottomTabNavigator();

export default function App() {
    return (
        <SafeAreaProvider>
            <ChatProvider>

                <StatusBar style="auto" />

                <NavigationContainer>
                    <Tab.Navigator
                        initialRouteName="ImagePickerScreen"
                        screenOptions={{
                            headerShown: false,
                        }}
                    >

                        <Tab.Screen
                            name="Conversations"
                            component={StackNavigation}
                        />

                        <Tab.Screen
                            name="AllUsers"
                            component={AllUsers}
                            options={{
                                headerShown: true,
                            }}
                        />

                        <Tab.Screen
                            name="ImagePickerScreen"
                            component={ImagePickerScreen}
                            options={{
                                headerShown: true,
                            }}
                        />

                        <Tab.Screen
                            name="CameraScreen"
                            component={CameraScreen}
                        />

                        <Tab.Screen
                            name="RawCameraScreen"
                            component={RawCameraScreen}
                        />

                    </Tab.Navigator>
                </NavigationContainer>

            </ChatProvider>
        </SafeAreaProvider>
    );
}
