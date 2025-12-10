import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { id } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Écran de détails</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informations reçues :</Text>
        {id && (
          <Text style={styles.idText}>
            ID : <Text style={styles.idValue}>{id}</Text>
          </Text>
        )}
        <Text style={styles.info}>
          Cet écran affiche les détails passés depuis l'écran d'accueil
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#e7fae9ff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#050505ff',
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  idText: {
    fontSize: 16,
    marginBottom: 15,
    color: '#555',
  },
  idValue: {
    fontWeight: 'bold',
    color: '#44db7eff',
  },
  info: {
    fontSize: 14,
    color: '#538d4cff',
    fontStyle: 'italic',
  },
});