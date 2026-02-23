// hooks/useCalculator.tsx
import { useState } from 'react';

export const useCalculator = () => {
  const [formula, setFormula] = useState('0');   // Ecuación completa
  const [number, setNumber] = useState('0');     // Número principal
  const [prevNumber, setPrevNumber] = useState('0'); // Memoria para operación
  const [operation, setOperation] = useState<string | null>(null);

  // Limpiar todo
  const clean = () => {
    setFormula('0');
    setNumber('0');
    setPrevNumber('0');
    setOperation(null);
  };

  // Construir número con validaciones
  const buildNumber = (numberString: string) => {
    if (number.includes('.') && numberString === '.') return;

    if (number.startsWith('0') || number.startsWith('-0')) {
      // Reemplazar 0 inicial
      if (numberString === '.') {
        setNumber(number + numberString);
      } else if (numberString === '0' && number.includes('.')) {
        setNumber(number + numberString);
      } else if (numberString === '0' && !number.includes('.')) {
        setNumber(numberString);
      } else {
        setNumber(number + numberString);
      }
    } else {
      setNumber(number + numberString);
    }
  };

  // Cambiar signo
  const changeSign = () => {
    setNumber(number.startsWith('-') ? number.slice(1) : '-' + number);
  };

  // Borrar último dígito
  const deleteLast = () => {
    setNumber(number.length > 1 ? number.slice(0, -1) : '0');
  };

  // Seleccionar operación
  const setOp = (op: string) => {
    setOperation(op);
    setPrevNumber(number);
    setNumber('0');
  };

  // Calcular resultado
  const calculateResult = () => {
    if (!operation) return;

    const num1 = parseFloat(prevNumber);
    const num2 = parseFloat(number);
    let result = 0;

    switch (operation) {
      case '+':
        result = num1 + num2; break;
      case '-':
        result = num1 - num2; break;
      case '×':
        result = num1 * num2; break;
      case '÷':
        result = num2 !== 0 ? num1 / num2 : 0; break;
    }

    setNumber(result.toString());
    setPrevNumber('0');
    setOperation(null);
  };

  return {
    number,
    formula,
    prevNumber,
    clean,
    buildNumber,
    changeSign,
    deleteLast,
    setOp,
    calculateResult,
  };
};
