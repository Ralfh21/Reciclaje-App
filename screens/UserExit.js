// src/screens/UserExit.js
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UserExit = ({ navigation }) => {
  useEffect(() => {
    // Simulamos el "logout"
    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'UsersOptions' }], // Asegúrate de que tu pantalla de login se llame "Login"
      });
    }, 1000);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Saliendo de la aplicación...</Text>
    </View>
  );
};

export default UserExit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    color: '#e74c3c',
    fontWeight: 'bold',
  },
});