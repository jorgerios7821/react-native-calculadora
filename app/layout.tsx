// app/_layout.tsx
import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Slot } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setBackgroundColorAsync('black'); // barra de Android negra
      NavigationBar.setButtonStyleAsync('light');     // botones claros
    }
  }, []);

  if (!loaded) return null; // Espera a que la fuente cargue

  return <Slot />;
}

