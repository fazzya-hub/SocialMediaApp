import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { LogBox } from 'react-native';

import { PostProvider } from './src/context/PostContext';
import AppNavigator from './src/navigation/AppNavigator';

LogBox.ignoreLogs([
  'Method writeAsStringAsync imported', 
]);

export default function App() {
  return (
    <SafeAreaProvider>
      <PostProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </PostProvider>
    </SafeAreaProvider>
  );
}