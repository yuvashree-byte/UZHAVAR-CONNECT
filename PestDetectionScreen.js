// PestDetectionScreen.js

import React, { useState } from 'react';
import { View, Text, Image, Button, StyleSheet, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function PestDetectionScreen() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const pickImage = async () => {
    setResult(null);
    let permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') {
      alert('Permission is required!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      base64: true,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      setImage(imageUri);
      detectPest(result.assets[0].base64);
    }
  };

  const detectPest = async (base64Image) => {
    setLoading(true);
    try {
      // Send to your model backend OR use a dummy result for now
      // Replace this with actual ML model API
      setTimeout(() => {
        setLoading(false);
        setResult({
          pest: 'Aphids',
          solution: 'Use neem oil spray every 3 days.',
        });
      }, 2000);
    } catch (error) {
      setLoading(false);
      alert('Detection failed. Try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Button title="📷 Upload Plant Photo" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={styles.image} />}
      {loading && <ActivityIndicator size="large" color="green" />}
      {result && (
        <View style={styles.result}>
          <Text style={styles.pestText}>🪲 Pest Detected: {result.pest}</Text>
          <Text style={styles.solutionText}>💡 Solution: {result.solution}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', flex: 1, backgroundColor: '#f1f8e9' },
  image: { width: 300, height: 300, marginTop: 20, borderRadius: 10 },
  result: { marginTop: 20, alignItems: 'center' },
  pestText: { fontSize: 18, fontWeight: 'bold', color: '#c62828' },
  solutionText: { fontSize: 16, color: '#2e7d32' },
});