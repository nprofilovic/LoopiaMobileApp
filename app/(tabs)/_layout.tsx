import { Tabs } from 'expo-router';
import { FileText, Home, Settings, Users } from 'lucide-react-native';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#E31E24',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          height: 70, // ✅ POVEĆANO sa 60 na 70
          paddingBottom: 16, // ✅ POVEĆANO sa 8 na 16
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Početna',
          tabBarIcon: ({ color, size }) => (
            <Home width={size} height={size} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="clients"
        options={{
          title: 'Klijenti',
          tabBarIcon: ({ color, size }) => (
            <Users width={size} height={size} color={color} />
          ),
        }}
      />
      
      <Tabs.Screen
        name="invoices"
        options={{
          title: 'Računi',
          tabBarIcon: ({ color, size }) => (
            <FileText width={size} height={size} color={color} />
          ),
          tabBarBadge: 4,
          tabBarBadgeStyle: {
            backgroundColor: '#F59E0B',
            fontSize: 10,
          },
        }}
      />
      
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Više',
          tabBarIcon: ({ color, size }) => (
            <Settings width={size} height={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}