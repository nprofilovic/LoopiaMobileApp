// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoopiaClient from '../api/loopiaClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState(null);

  useEffect(() => {
    loadStoredCredentials();
  }, []);

  const loadStoredCredentials = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('user');
      console.log('Loaded stored user:', storedUser);
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        
        // Kreiraj Loopia klijent
        const loopiaClient = new LoopiaClient(userData.username, userData.password);
        setClient(loopiaClient);
      }
    } catch (error) {
      console.error('Error loading credentials:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (username, password) => {
    console.log('Login called with:', username);
    try {
      const userData = { username, password };
      
      // Prvo kreiraj klijent i testiraj konekciju
      const loopiaClient = new LoopiaClient(username, password);
      
      // Test API poziv (opciono - možeš zakomentarisati za brže testiranje)
      // try {
      //   await loopiaClient.call('getCustomers', []);
      // } catch (apiError) {
      //   console.log('API test failed:', apiError);
      //   return {
      //     success: false,
      //     error: 'Neispravno korisničko ime ili lozinka',
      //   };
      // }
      
      // Setuj user i client
      setUser(userData);
      setClient(loopiaClient);
      console.log('User state updated:', userData);
      
      // Sačuvaj u AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      console.log('User saved to AsyncStorage');
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        error: error.message || 'Greška pri prijavljivanju',
      };
    }
  };

  const logout = async () => {
    console.log('Logout called');
    try {
      await AsyncStorage.removeItem('user');
      setUser(null);
      setClient(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    client,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;