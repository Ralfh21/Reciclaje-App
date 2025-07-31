import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LottieView from 'lottie-react-native';

const UserConciencia = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🚨 Conciencia Ecológica</Text>

      <View style={styles.alertBox}>
        <Text style={styles.alertTitle}>❌ ¿Qué pasa si no reciclamos?</Text>
        <Text style={styles.alertText}>
          Cuando no clasificamos correctamente nuestros residuos, contribuimos a la contaminación del suelo, aire y agua.
          Muchos materiales, como el plástico y el vidrio, pueden tardar cientos o miles de años en descomponerse.
        </Text>
      </View>

      <View style={styles.alertBox}>
        <Text style={styles.alertTitle}>🔥 Consecuencias Ambientales</Text>
        <Text style={styles.alertText}>
          - 🌎 Se generan más de 2 mil millones de toneladas de residuos al año.
          {'\n'}- 🐢 Más de 1 millón de animales marinos mueren por ingerir plástico.
          {'\n'}- 🏞️ Los vertederos ilegales contaminan aguas subterráneas y destruyen ecosistemas.
        </Text>
      </View>

      <View style={styles.alertBox}>
        <Text style={styles.alertTitle}>💡 ¿Qué puedes hacer tú?</Text>
        <Text style={styles.alertText}>
          - Separa tus residuos en casa: plástico, vidrio, papel, orgánico.
          {'\n'}- Reutiliza bolsas, botellas y envases.
          {'\n'}- Educa a tus familiares y amigos.
          {'\n'}- Usa apps o contenedores inteligentes para clasificar mejor.
        </Text>
      </View>

      <View style={styles.animationContainer}>
        <LottieView
          source={require('../assets/earth-sad.json')} // Debes colocar este archivo en assets
          autoPlay
          loop
          style={{ width: 200, height: 200 }}
        />
        <Text style={styles.footer}>El planeta necesita tu ayuda 🌍</Text>
      </View>
    </ScrollView>
  );
};

export default UserConciencia;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#eafaf1',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#c0392b',
    textAlign: 'center',
    marginBottom: 20,
  },
  alertBox: {
    backgroundColor: '#f8d7da',
    borderLeftWidth: 6,
    borderLeftColor: '#c0392b',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#b03a2e',
    marginBottom: 8,
  },
  alertText: {
    fontSize: 16,
    color: '#5d6d7e',
    lineHeight: 22,
  },
  animationContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  footer: {
    fontSize: 16,
    color: '#c0392b',
    marginTop: 10,
    fontWeight: 'bold',
  },
});