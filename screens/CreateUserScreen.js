import React, { useState } from "react";
import { View, TextInput, ScrollView, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import { db } from "../database/firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { Ionicons } from '@expo/vector-icons';

const CreateUserScreen = ({ navigation }) => {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
  };

  const [state, setState] = useState(initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChangeText = (value, name) => {
    setState({ ...state, [name]: value });
  };

  const validateEmail = (email) => /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
  const validatePhone = (phone) => /^[0-9]{7,15}$/.test(phone);

  const saveNewUser = async () => {
    const { name, email, phone, username, password, confirmPassword } = state;

    if (!name || !email || !phone || !username || !password || !confirmPassword) {
      Alert.alert("❗ Campos Incompletos", "Por favor, completa todos los campos.");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("❗ Email inválido", "Por favor, ingresa un correo electrónico válido.");
      return;
    }

    if (!validatePhone(phone)) {
      Alert.alert("❗ Teléfono inválido", "El número debe tener entre 7 y 15 dígitos.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("❗ Error", "Las contraseñas no coinciden.");
      return;
    }

    try {
      // Verificar si el username ya existe
      const q = query(collection(db, "users"), where("username", "==", username));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        Alert.alert("⚠️ Usuario en uso", "El nombre de usuario ya está registrado.");
        return;
      }

      // Crear nuevo usuario
      await addDoc(collection(db, "users"), {
        name,
        email,
        phone,
        username,
        password, // En producción, se recomienda encriptar
      });

      Alert.alert("✅ Éxito", "Usuario creado correctamente.", [
        { text: "OK", onPress: () => navigation.replace("UsersOptions") }
      ]);
    } catch (error) {
      console.error("Error al registrar:", error);
      Alert.alert("⚠️ Error", "Hubo un problema al crear el usuario.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🌿 Registro de Usuario</Text>

      {["name", "username", "email", "phone"].map((field, i) => (
        <View style={styles.inputGroup} key={i}>
          <TextInput
            placeholder={
              field === "name" ? "Nombre" :
              field === "username" ? "Nombre de Usuario" :
              field === "email" ? "Correo Electrónico" :
              "Teléfono"
            }
            keyboardType={field === "phone" ? "phone-pad" : "default"}
            value={state[field]}
            onChangeText={(value) => handleChangeText(value, field)}
            style={styles.input}
            placeholderTextColor="#333"
          />
        </View>
      ))}

      {/* Password */}
      <View style={styles.inputGroup}>
        <TextInput
          placeholder="Contraseña"
          secureTextEntry={!showPassword}
          value={state.password}
          onChangeText={(value) => handleChangeText(value, "password")}
          style={styles.input}
          placeholderTextColor="#333"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons name={showPassword ? "eye" : "eye-off"} size={24} color="gray" />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
      <View style={styles.inputGroup}>
        <TextInput
          placeholder="Confirmar Contraseña"
          secureTextEntry={!showConfirm}
          value={state.confirmPassword}
          onChangeText={(value) => handleChangeText(value, "confirmPassword")}
          style={styles.input}
          placeholderTextColor="#333"
        />
        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
          <Ionicons name={showConfirm ? "eye" : "eye-off"} size={24} color="gray" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={saveNewUser}>
        <Text style={styles.buttonText}>✅ Guardar Usuario</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d5f5e3',
    padding: 25,
  },
  title: {
    fontSize: 26,
    color: '#145a32',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    textShadowColor: '#a9dfbf',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: '#d6f5f7',
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 10,
    elevation: 3,
    shadowColor: '#555',
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    color: '#000',
  },
  saveButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 20,
    marginTop: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#145A32',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CreateUserScreen;