import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function AppBar() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appBar}>
        <Text style={styles.title}>Mon Application</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#4cd65eff',
  },
  appBar: {
    height: 60,
    backgroundColor: '#3b8a23ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});