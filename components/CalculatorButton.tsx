// components/CalculatorButton.tsx
import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, Text } from 'react-native';
import { Colors } from '../constants/Colors';
import { globalStyles } from '../styles/global-styles';

interface Props {
  label: string;
  color?: string;       // Color de fondo
  blackText?: boolean;  // Texto negro si es true
  doubleSize?: boolean; // Botón ancho (ej: '0')
  onPress: () => void;
}

export const CalculatorButton = ({
  label,
  color = Colors.darkGray,
  blackText = false,
  doubleSize = false,
  onPress,
}: Props) => {
  return (
    <Pressable
  style={({ pressed }) => [
    globalStyles.button,
    {
      backgroundColor: color,
      opacity: pressed ? 0.8 : 1,
      width: doubleSize ? 180 : 80,
    },
  ]}
  onPress={() => {
    Haptics.selectionAsync();
    onPress();
  }}
>

      <Text style={{
        color: blackText ? 'black' : Colors.textPrimary,
        fontSize: 28,
        fontFamily: 'SpaceMono',
      }}>
        {label}
      </Text>
    </Pressable>
  );
};
