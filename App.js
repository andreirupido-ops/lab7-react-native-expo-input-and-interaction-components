
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  // TextInput states
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  // Counter state
  const [count, setCount] = useState(0);

  // Dark Mode state
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Favorite foods
  const foods = [
    { id: '1', name: 'Adobo' },
    { id: '2', name: 'Sinigang' },
    { id: '3', name: 'Lechon' },
    { id: '4', name: 'Halo-halo' },
    { id: '5', name: 'Pancit' },
  ];

  // Theme colors
  const backgroundColor = isDarkMode ? '#121212' : '#FFFFFF';
  const textColor = isDarkMode ? '#FFFFFF' : '#222222';
  const inputBackground = isDarkMode ? '#252525' : '#FFFFFF';

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor }]}
    >
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[
            styles.foodItem,
            {
              backgroundColor: isDarkMode ? '#252525' : '#F1F1F1',
            }
          ]}>
            <Text style={{ color: textColor }}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
        ListHeaderComponent={
          <View>
            {/* TITLE */}
            <Text style={[styles.title, { color: textColor }]}>
              Input Lab
            </Text>

            {/* NAME INPUT */}
            <Text style={[styles.label, { color: textColor }]}>
              Your name
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackground,
                  color: textColor,
                }
              ]}
              placeholder="Enter your name"
              placeholderTextColor={isDarkMode ? '#AAAAAA' : '#888888'}
              value={name}
              onChangeText={setName}
            />

            <Text style={[styles.greeting, { color: textColor }]}>
              Hello, {name || 'Guest'}!
            </Text>

            {/* AGE INPUT */}
            <Text style={[styles.label, { color: textColor }]}>
              Age (numeric keyboard)
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackground,
                  color: textColor,
                }
              ]}
              placeholder="e.g. 19"
              placeholderTextColor={isDarkMode ? '#AAAAAA' : '#888888'}
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
            />

            {/* COUNTER */}
            <Text style={[styles.label, { color: textColor }]}>
              Counter
            </Text>

            <View style={styles.counterContainer}>
              <View style={styles.counterButton}>
                <Button
                  title="-"
                  color="#555555"
                  onPress={() => setCount(count - 1)}
                />
              </View>

              <Text style={[styles.counterText, { color: textColor }]}>
                {count}
              </Text>

              <View style={styles.counterButton}>
                <Button
                  title="+"
                  color="#555555"
                  onPress={() => setCount(count + 1)}
                />
              </View>
            </View>

            {/* PRESSABLE RESET BUTTON */}
            <Pressable
              onPress={() => setCount(0)}
              style={({ pressed }) => [
                styles.resetButton,
                {
                  backgroundColor: pressed ? '#777777' : '#333333',
                }
              ]}
            >
              <Text style={styles.resetButtonText}>
                Reset Counter (Pressable)
              </Text>
            </Pressable>

            {/* DARK MODE */}
            <View style={styles.switchContainer}>
              <Text style={[styles.label, { color: textColor }]}>
                Dark Mode
              </Text>

              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
              />
            </View>

            {/* ALERT */}
            <View style={styles.alertButton}>
              <Button
                title="SHOW ALERT"
                color="#555555"
                onPress={() =>
                  Alert.alert(
                    'Hello!',
                    'You pressed the alert button.',
                    [{ text: 'OK' }]
                  )
                }
              />
            </View>

            {/* FAVORITE FOODS TITLE */}
            <Text style={[styles.sectionTitle, { color: textColor }]}>
              Favorite Foods
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  listContainer: {
    padding: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
    fontSize: 15,
  },

  greeting: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  counterButton: {
    width: 65,
  },

  counterText: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  resetButton: {
    padding: 12,
    borderRadius: 7,
    alignItems: 'center',
    marginBottom: 15,
  },

  resetButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  alertButton: {
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  foodItem: {
    padding: 12,
    borderRadius: 5,
    marginBottom: 5,
  },
});
