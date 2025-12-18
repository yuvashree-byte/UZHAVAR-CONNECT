import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  SafeAreaView
} from 'react-native';

const marketData = [
  {
    title: '🥦 Vegetables',
    data: [
      { crop: '🌶 Tomato', price: '₹32/kg' },
      { crop: '🧅 Onion', price: '₹25/kg' },
      { crop: '🥔 Potato', price: '₹20/kg' },
      { crop: '🌶 Chili', price: '₹45/kg' },
    ],
  },
  {
    title: '🍎 Fruits',
    data: [
      { crop: '🥥 Coconut', price: '₹12/piece' },
      { crop: '🍌 Banana', price: '₹40/dozen' },
      { crop: '🥭 Mango', price: '₹100/kg' },
    ],
  },
  {
    title: '🌾 Grains & Seeds',
    data: [
      { crop: '🥜 Groundnut', price: '₹68/kg' },
    ],
  },
  {
    title: '🧃 Others',
    data: [
      { crop: '🍬 Sugarcane', price: '₹30/bundle' },
    ],
  },
];

export default function MarketPricesScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.crop}>{item.crop}</Text>
      <Text style={styles.price}>{item.price}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>📊 Market Prices Today</Text>
      <SectionList
        sections={marketData}
        keyExtractor={(item, index) => item.crop + index}
        renderItem={renderItem}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 30,
    backgroundColor: '#f9fbe7',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#33691e',
    marginBottom: 10,
    textAlign: 'center',
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '700',
    backgroundColor: '#dcedc8',
    padding: 10,
    borderRadius: 8,
    marginTop: 20,
    color: '#2e7d32',
  },
  card: {
    backgroundColor: '#c5e1a5',
    padding: 14,
    borderRadius: 10,
    marginVertical: 6,
    marginHorizontal: 6,
    alignItems: 'center',
  },
  crop: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2e7d32',
  },
  price: {
    fontSize: 16,
    color: '#1b5e20',
  },
});