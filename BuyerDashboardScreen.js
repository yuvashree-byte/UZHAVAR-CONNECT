// BuyerDashboardScreen.js

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const sampleData = [
  { id: '1', product: 'Tomatoes', quantity: '20 kg', price: '₹30/kg' },
  { id: '2', product: 'Mangoes', quantity: '15 kg', price: '₹80/kg' },
  { id: '3', product: 'Rice', quantity: '100 kg', price: '₹40/kg' },
];

export default function BuyerDashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛒 Buyer Dashboard</Text>
      <FlatList
        data={sampleData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.product}</Text>
            <Text style={styles.details}>Quantity: {item.quantity}</Text>
            <Text style={styles.details}>Price: {item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#e3f2fd',
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#0d47a1',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#bbdefb',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  details: {
    fontSize: 14,
    color: '#333',
  },
});
