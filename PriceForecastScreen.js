// PriceForecastScreen.js

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function PriceForecastScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📈 Price Forecast</Text>
      <Text style={styles.description}>
        Here you'll see predicted prices of major crops based on historical trends and market analysis.
      </Text>
      <Text style={styles.note}>
        🔍 Feature Coming Soon: AI-based price predictions for next 7–30 days!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#0d47a1',
  },
  description: {
    fontSize: 18,
    textAlign: 'center',
    color: '#1565c0',
  },
  note: {
    marginTop: 20,
    fontSize: 16,
    fontStyle: 'italic',
    color: '#1e88e5',
  },
});