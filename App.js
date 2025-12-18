
// App.js – UzhavarConnect Full Version with Pest Detection
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

// Screens
import MarketPricesScreen from './MarketPricesScreen';
import PriceForecastScreen from './PriceForecastScreen';
import SellProduceScreen from './SellProduceScreen';
import BuyerDashboardScreen from './BuyerDashboardScreen';
import WeatherScreen from './WeatherScreen';
import PestDetectionScreen from './PestDetectionScreen';

const Stack = createStackNavigator();

// Home Screen UI
function HomeScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>🌾 UzhavarConnect</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('MarketPrices')}>
        <Text style={styles.cardText}>📊 Market Prices</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PriceForecast')}>
        <Text style={styles.cardText}>📈 Price Forecast</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('SellProduce')}>
        <Text style={styles.cardText}>📦 Sell Your Produce</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('BuyerDashboard')}>
        <Text style={styles.cardText}>🛒 Buyer Dashboard</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Weather')}>
        <Text style={styles.cardText}>⛅ Climate Prediction</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('PestDetection')}>
        <Text style={styles.cardText}>🌿 Pest Detection</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

// Main App Function
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="MarketPrices" component={MarketPricesScreen} />
        <Stack.Screen name="PriceForecast" component={PriceForecastScreen} />
        <Stack.Screen name="SellProduce" component={SellProduceScreen} />
        <Stack.Screen name="BuyerDashboard" component={BuyerDashboardScreen} />
        <Stack.Screen name="Weather" component={WeatherScreen} />
        <Stack.Screen name="PestDetection" component={PestDetectionScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#f1f8e9',
    flexGrow: 1,
    alignItems: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#33691e',
  },
  card: {
    backgroundColor: '#8bc34a',
    width: '100%',
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  cardText: {
    fontSize: 18,
    color: 'white',
    fontWeight: '600',
  },
});