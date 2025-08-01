import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, DevSettings } from 'react-native';

interface ErrorScreenProps {
  error: Error;
}

const ErrorScreen: React.FC<ErrorScreenProps> = ({ error }) => {
  const reloadApp = () => {
    DevSettings.reload();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Something went wrong</Text>

      <ScrollView contentContainerStyle={styles.errorBox}>
        <Text style={styles.errorMessage}>
          {error?.message || 'Unknown error occurred'}
        </Text>
      </ScrollView>

      <TouchableOpacity style={styles.button} onPress={reloadApp}>
        <Text style={styles.buttonText}>Reload App</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ErrorScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  errorBox: {
    padding: 12,
    backgroundColor: '#FFF0F0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFD0D0',
    marginBottom: 20,
    maxWidth: '90%',
  },
  errorMessage: {
    color: '#D9534F',
    fontSize: 14,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
