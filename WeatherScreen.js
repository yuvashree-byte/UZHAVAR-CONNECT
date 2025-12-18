import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

const API_KEY = `ce7dafb256055b7d42b4a14c3342c3c4`; // 🔁 Replace with your actual OpenWeatherMap API key

const WeatherScreen = () => {
  const [city, setCity] = useState('Chennai');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
        setError('City not found!');
      }
    } catch (err) {
      setError('Failed to load weather data');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(); // initial fetch for default city
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🌦 Climate Forecast</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter city name"
        value={city}
        onChangeText={setCity}
      />

      <TouchableOpacity style={styles.button} onPress={fetchWeather}>
        <Text style={styles.buttonText}>Get Weather</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#33691e" style={{ marginTop: 20 }} />}

      {error && <Text style={styles.errorText}>❌ {error}</Text>}

      {weather && !loading && (
        <View style={styles.card}>
          <Text style={styles.city}>{weather.name}</Text>
          <Text style={styles.temp}>🌡 {weather.main.temp}°C</Text>
          <Text style={styles.desc}>📝 {weather.weather[0].description}</Text>
          <Text>💨 Wind: {weather.wind.speed} m/s</Text>
          <Text>💧 Humidity: {weather.main.humidity}%</Text>
        </View>
      )}
    </View>
  );
};

export default WeatherScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f8e9',
    padding: 20,
    alignItems: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
    color: '#2e7d32',
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    width: '100%',
    padding: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#8bc34a',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#aed581',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 5,
  },
  city: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  temp: {
    fontSize: 30,
    marginVertical: 10,
    fontWeight: 'bold',
    color: '#1b5e20',
  },
  desc: {
    fontStyle: 'italic',
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
    fontWeight: 'bold',
    marginTop: 15,
  },
});
