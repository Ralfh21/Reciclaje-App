import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Image } from 'react-native';

const UsersOptions = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Logo ecológico */}
      <Image
        source={require('../assets/logo.jpg')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Título */}
      <Text style={styles.title}>🌿 REKIBI: RECICLADOR INTELIGENTE 🌿</Text>

      {/* Botones */}
      <TouchableOpacity
        style={styles.leafButton}
        onPress={() => navigation.navigate("UserScreenLogin")}
      >
        <Text style={styles.buttonText}>🌱 Ingresar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.leafButton}
        onPress={() => navigation.navigate("CreateUserScreen")}
      >
        <Text style={styles.buttonText}>🍃 Registrarse</Text>
      </TouchableOpacity>
    </View>
  );
};

export default UsersOptions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecfdf5', // verde suave claro
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#2ecc71',
    shadowColor: '#145A32',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e8449',
    textShadowColor: '#a3e4d7',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
    marginBottom: 40,
    textAlign: 'center',
  },
  leafButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#145A32',
    shadowOffset: { width: 2, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: '#1e8449',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});