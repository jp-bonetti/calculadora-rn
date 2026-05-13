import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useState } from 'react';
import { Button, Text, MD3LightTheme as DefaultTheme, PaperProvider } from 'react-native-paper';

function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumberPress = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const currentValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation) {
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return prev / current;
      default:
        return current;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const currentValue = parseFloat(display);
      const result = calculate(previousValue, currentValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#6200ee',
      secondary: '#03dac6',
    },
  };

  return (
    <PaperProvider theme={theme}>
      <View style={styles.container}>
        {/* Display */}
        <View style={styles.displayContainer}>
          <Text style={styles.displayText}>{display}</Text>
        </View>

        {/* Botões da Calculadora */}
        <View style={styles.buttonsContainer}>
          {/* Primeira Linha */}
          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              onPress={handleClear}
              style={[styles.button, styles.buttonClear]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              C
            </Button>
            <Button
              mode="contained"
              onPress={() => handleOperation('/')}
              style={[styles.button, styles.buttonOperator]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              ÷
            </Button>
            <Button
              mode="contained"
              onPress={() => handleOperation('*')}
              style={[styles.button, styles.buttonOperator]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              ×
            </Button>
          </View>

          {/* Segunda Linha */}
          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(7)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              7
            </Button>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(8)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              8
            </Button>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(9)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              9
            </Button>
            <Button
              mode="contained"
              onPress={() => handleOperation('-')}
              style={[styles.button, styles.buttonOperator]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              −
            </Button>
          </View>

          {/* Terceira Linha */}
          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(4)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              4
            </Button>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(5)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              5
            </Button>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(6)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              6
            </Button>
            <Button
              mode="contained"
              onPress={() => handleOperation('+')}
              style={[styles.button, styles.buttonOperator]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              +
            </Button>
          </View>

          {/* Quarta Linha */}
          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(1)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              1
            </Button>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(2)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              2
            </Button>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(3)}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              3
            </Button>
            <Button
              mode="contained"
              onPress={handleEquals}
              style={[styles.button, styles.buttonEquals]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              =
            </Button>
          </View>

          {/* Quinta Linha */}
          <View style={styles.buttonRow}>
            <Button
              mode="contained"
              onPress={() => handleNumberPress(0)}
              style={[styles.button, styles.buttonZero]}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              0
            </Button>
            <Button
              mode="contained"
              onPress={handleDecimal}
              style={styles.button}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
            >
              .
            </Button>
          </View>
        </View>

        <StatusBar style="auto" />
      </View>
    </PaperProvider>
  );
}

export default CalculatorApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingVertical: 40,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  displayContainer: {
    backgroundColor: '#2d2d2d',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    justifyContent: 'flex-end',
    minHeight: 100,
    elevation: 3,
  },
  displayText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'right',
  },
  buttonsContainer: {
    gap: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    borderRadius: 12,
    minHeight: 100,
    justifyContent: 'center',
    backgroundColor: '#6200ee',
    paddingHorizontal: 0,
  },
  buttonContent: {
    height: 100,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  buttonLabel: {
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 40,
    marginHorizontal: 0,
  },
  buttonOperator: {
    backgroundColor: '#ff6b6b',
  },
  buttonClear: {
    backgroundColor: '#ff9800',
  },
  buttonEquals: {
    backgroundColor: '#4caf50',
  },
  buttonZero: {
    flex: 2,
  },
});
