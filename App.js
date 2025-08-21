import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [firstNumber, setFirstNumber] = useState('');
  const [secondNumber, setSecondNumber] = useState('');
  const [result, setResult] = useState('');

  const handleSum = () => {
    const num1 = parseFloat(firstNumber) || 0;
    const num2 = parseFloat(secondNumber) || 0;
    const sum = num1 + num2;
    setResult(sum.toString());
  };

  const handleSubtraction = () => {
    const num1 = parseFloat(firstNumber) || 0;
    const num2 = parseFloat(secondNumber) || 0;
    const difference = num1 - num2;
    setResult(difference.toString());
  };

  const clearInputs = () => {
    setFirstNumber('');
    setSecondNumber('');
    setResult('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Calculator</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>First Number:</Text>
        <TextInput
          style={styles.input}
          value={firstNumber}
          onChangeText={setFirstNumber}
          keyboardType="numeric"
          placeholder="Enter first number"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Second Number:</Text>
        <TextInput
          style={styles.input}
          value={secondNumber}
          onChangeText={setSecondNumber}
          keyboardType="numeric"
          placeholder="Enter second number"
          placeholderTextColor="#999"
        />
      </View>

      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <Button title="Add (+)" onPress={handleSum} color="#4CAF50" />
        </View>
        <View style={styles.button}>
          <Button title="Subtract (-)" onPress={handleSubtraction} color="#f44336" />
        </View>
      </View>

      <View style={styles.resultContainer}>
        <Text style={styles.resultLabel}>Result:</Text>
        <Text style={styles.resultText}>{result || '0'}</Text>
      </View>

      <View style={styles.clearButton}>
        <Button title="Clear" onPress={clearInputs} color="#FF9800" />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
  },
  inputContainer: {
    width: '100%',
    maxWidth: 300,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: '#fff',
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 300,
    marginTop: 20,
    marginBottom: 30,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },
  resultContainer: {
    alignItems: 'center',
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    width: '100%',
    maxWidth: 300,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  resultText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  clearButton: {
    width: '100%',
    maxWidth: 300,
    borderRadius: 8,
    overflow: 'hidden',
  },
});
