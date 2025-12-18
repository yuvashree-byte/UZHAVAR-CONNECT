import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function SellProduceScreen() {
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = () => {
    if (!product || !quantity || !price) {
      Alert.alert('Missing Information', 'Please fill in all fields.');
      return;
    }

    // ✅ This uses backticks (`) for the message
    Alert.alert(
      '✅ Product Submitted',
     ' Product: ${product}\nQuantity: ${quantity}\nPrice: ₹${price}/unit'
    );

    setProduct('');
    setQuantity('');
    setPrice('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Sell Your Produce</Text>

      <TextInput
        style={styles.input}
        placeholder="Product Name"
        value={product}
        onChangeText={setProduct}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity (e.g. 100kg)"
        value={quantity}
        onChangeText={setQuantity}
      />
      <TextInput
        style={styles.input}
        placeholder="Price per unit (₹)"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <Button title="Submit" onPress={handleSubmit} color="#4caf50" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 24,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  input: {
    height: 48,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderColor: '#a5d6a7',
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 12,
    fontSize: 16,
  },
});