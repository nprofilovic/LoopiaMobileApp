import { Slot } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../src/context/AuthContext';
import { ClientProvider } from '../src/context/ClientContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ClientProvider>
          <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
          <Slot />
        </ClientProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}