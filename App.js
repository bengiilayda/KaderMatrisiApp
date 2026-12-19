import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import GalaxySplash from './src/components/GalaxySplash';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <AuthProvider>
      <StatusBar style="light" />
      {showSplash ? (
        <GalaxySplash onFinish={() => setShowSplash(false)} />
      ) : (
        <AppNavigator />
      )}
    </AuthProvider>
  );
}