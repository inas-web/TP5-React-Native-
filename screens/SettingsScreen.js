import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚙️ Paramètres</Text>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingText}>Activer les notifications</Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: '#43e466ff', true: '#90ff81ff' }}
          thumbColor={notifications ? '#74f168ff' : '#1fb640ff'}
        />
      </View>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingText}>Mode sombre</Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#43e466ff', true: '#90ff81ff' }}
          thumbColor={darkMode ? '#74f168ff' : '#1fb640ff'}
        />
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>À propos</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
        <Text style={styles.info}>
          Application React Native avec navigation
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeeeff',
  },
  settingText: {
    fontSize: 16,
    color: '#333',
  },
  section: {
    marginTop: 40,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#48b948ff',
  },
  version: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  info: {
    fontSize: 14,
    color: '#b4b4b4ff',
  },
});