// components/ThemeText.tsx
import React from 'react';
import { Text, TextStyle } from 'react-native';
import { Colors } from '../constants/Colors';

interface Props {
  children: string;
  variant?: 'h1' | 'h2';
  style?: TextStyle;
}

export const ThemeText = ({ children, variant = 'h2', style }: Props) => {
  const fontSize = variant === 'h1' ? 60 : 30;
  return (
    <Text style={[{ color: Colors.textPrimary, fontFamily: 'SpaceMono', fontSize }, style]}>
      {children}
    </Text>
  );
};
