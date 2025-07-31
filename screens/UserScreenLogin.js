import React, { useState } from 'react';
import {
  View,
  TextInput,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../database/firebase';
import { Ionicons } from '@expo/vector-icons';

const UserScreenLogin = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }

    try {
      const q = query(
        collection(db, 'users'),
        where('username', '==', username),
        where('password', '==', password)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        Alert.alert(
  '🌿 ¡Bienvenido a REKIBI! 🌿',
  `Aquí empieza tu aventura ecológica 🌎\n\nPrepárate ${username} para hacer el cambio 🍃\n\n¡El planeta te lo agradecerá con cada residuo que clasifiques! ♻️`,
  [
    {
      text: '🌱 Continuar',
      onPress: () => navigation.navigate('UsersList', { userName: username }),
      style: 'default',
    },
  ],
  { cancelable: false }
);
        navigation.navigate('UsersList', { userName: username });
      } else {
        Alert.alert('Error', 'Credenciales inválidas.');
      }
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      Alert.alert('Error', 'Hubo un problema al intentar ingresar.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌱 Iniciar Sesión</Text>

      <TextInput
        placeholder="Nombre de usuario"
        placeholderTextColor="#555"
        onChangeText={setUsername}
        style={styles.input}
        autoCapitalize="none"
      />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Contraseña"
          placeholderTextColor="#555"
          onChangeText={setPassword}
          style={styles.passwordInput}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons name={showPassword ? 'eye' : 'eye-off'} size={28} color="gray" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>🌿 Ingresar</Text>
      </TouchableOpacity>
      <Text style={styles.motivationalText}>
       ♻️ Solo una foto... y estarás ayudando al planeta.{"\n"}
       📸 Enfoca, captura y deja que <Text style={styles.highlight}>Rekibi</Text> te diga cómo reciclar.
      </Text>
      
    </View>
  );
};

export default UserScreenLogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d4efdf',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  title: {
    fontSize: 32,
    color: '#1e8449',
    fontWeight: 'bold',
    marginBottom: 40,
    textShadowColor: '#a9dfbf',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  input: {
    width: '100%',
    backgroundColor: '#d6f5f7',
    color: '#000',
    paddingVertical: 15,
    paddingHorizontal: 20,
    fontSize: 18,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#555',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d6f5f7',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginBottom: 30,
    shadowColor: '#555',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  passwordInput: {
    flex: 1,
    fontSize: 18,
    color: '#000',
  },
  loginButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 4,
    shadowColor: '#145A32',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  loginText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  motivationalText: {
  marginTop: 40,
  textAlign: 'center',
  color: '#145A32',
  fontSize: 16,
  fontStyle: 'italic',
  backgroundColor: '#eafaf1',
  padding: 15,
  borderRadius: 10,
  elevation: 2,
  shadowColor: '#1e8449',
  shadowOffset: { width: 1, height: 1 },
  shadowOpacity: 0.3,
  shadowRadius: 3,
},
highlight: {
  fontWeight: 'bold',
  color: '#27ae60',
},
});