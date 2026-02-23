// app/index.tsx
import React from 'react';
import { View } from 'react-native';
import { CalculatorButton } from '../components/CalculatorButton';
import { ThemeText } from '../components/ThemeText';
import { Colors } from '../constants/Colors';
import { useCalculator } from '../hooks/useCalculator';
import { globalStyles } from '../styles/global-styles';

export default function CalculatorScreen() {
  const {
    number,
    prevNumber,
    clean,
    buildNumber,
    changeSign,
    deleteLast,
    setOp,
    calculateResult,
  } = useCalculator();

  const handlePress = (label: string) => {
    switch (label) {
      case 'C': clean(); break;
      case '+/-': changeSign(); break;
      case 'del': deleteLast(); break;
      case '+': case '-': case '×': case '÷': setOp(label); break;
      case '=': calculateResult(); break;
      default: buildNumber(label); break;
    }
  };

  const buttons = [
    ['C', '+/-', 'del', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  return (
    <View style={globalStyles.background}>
      <View style={globalStyles.calculatorContainer}>
        {prevNumber !== '0' && (
          <ThemeText variant="h2" style={{ color: Colors.lightGray }}>
            {prevNumber}
          </ThemeText>
        )}
        <ThemeText variant="h1">{number}</ThemeText>

        {buttons.map((row, i) => (
          <View key={i} style={globalStyles.row}>
            {row.map((btn) => (
              <CalculatorButton
                key={btn}
                label={btn}
                color={
                  ['+', '-', '×', '÷', '='].includes(btn)
                    ? Colors.primary
                    : btn === 'C' || btn === '+/-' || btn === 'del'
                    ? Colors.lightGray
                    : Colors.darkGray
                }
                blackText={btn === 'C' || btn === '+/-' || btn === 'del'}
                doubleSize={btn === '0'}
                onPress={() => handlePress(btn)}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}
