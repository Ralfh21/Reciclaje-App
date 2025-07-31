import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../database/firebase';

const UsersList = ({ route, navigation }) => {
  const userName = route.params?.userName || "Usuario";

  const [residuoCount, setResiduoCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResiduoCount = async () => {
      try {
        const residuosRef = collection(db, 'Residuos');
        const q = query(residuosRef, where('username', '==', userName));
        const snapshot = await getDocs(q);
        setResiduoCount(snapshot.size);
      } catch (error) {
        console.error('Error al contar residuos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResiduoCount();
  }, [userName]);

  let medal = '';
  let medalColor = '';
  let message = '';

  if (residuoCount >= 30) {
    medal = '🥇';
    medalColor = '#f1c40f';
    message = '¡Eres un campeón ecológico! Tu compromiso está salvando al planeta.';
  } else if (residuoCount >= 20) {
    medal = '🥈';
    medalColor = '#bdc3c7';
    message = '¡Estás brillando por el planeta! Sigue clasificando residuos con pasión.';
  } else if (residuoCount >= 10) {
    medal = '🥉';
    medalColor = '#cd7f32';
    message = '¡Gran comienzo, sigue reciclando! Vas por muy buen camino.';
  } else {
    medal = '🧪';
    medalColor = '#7f8c8d';
    message = 'Clasifica tu primer residuo para comenzar a cuidar el planeta.';
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2ecc71" />
        <Text style={{ marginTop: 10, color: '#2ecc71' }}>Cargando tu nivel ecológico...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Text style={styles.title}>♻️ RECICLADOR INTELIGENTE DE ÚLTIMA GENERACIÓN ♻️</Text>
      <Text style={styles.welcome}>¡Bienvenido, {userName}!</Text>

      <TouchableOpacity
        style={[styles.button, styles.scanButton]}
        onPress={() => navigation.navigate("UserCamara", { userName })}
      >
        <Text style={styles.buttonText}>📷 Escanear Residuo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.historyButton]}
        onPress={() => navigation.navigate("UserHistorial", { userName })}
      >
        <Text style={styles.buttonText}>🗃 Ver Historial</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#1abc9c' }]}
        onPress={() => navigation.navigate("UserFases", { userName })}
      >
        <Text style={styles.buttonText}>📘 Cómo Clasificar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.infoButton]}
        onPress={() => navigation.navigate("UserConciencia", { userName })}
      >
        <Text style={styles.buttonText}>🚨 Conciencia Ecológica</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.exitButton]}
        onPress={() => navigation.navigate("UserExit", { userName })}
      >
        <Text style={styles.buttonText}>🚪 SALIR</Text>
      </TouchableOpacity>

      <View style={[styles.medalContainer, { backgroundColor: medalColor + '20' }]}>
        <Text style={styles.medalEmoji}>{medal}</Text>
        <Text style={styles.medalText}>{message}</Text>
        <Text style={styles.medalSubtext}>Has clasificado {residuoCount} residuos</Text>
      </View>
    </ScrollView>
  );
};

export default UsersList;

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: '#e9f7ef',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 60,
  },
  title: {
  fontSize: 26,
  color: '#2ecc71',
  fontWeight: 'bold',
  textAlign: 'center',
  marginBottom: 10,
  textShadowColor: '#a3f7bf',
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 8,
  letterSpacing: 1,
},

welcome: {
  fontSize: 20,
  color: '#1e8449',
  textAlign: 'center',
  marginBottom: 20,
  fontWeight: '600',
  textShadowColor: '#b2f0d0',
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 4,
},
  button: {
  paddingVertical: 12,  // antes 15
  paddingHorizontal: 30,
  borderRadius: 25,
  marginVertical: 6,  // antes 10
  width: '85%',
  alignItems: 'center',
  elevation: 3,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 5,
},
  buttonText: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
  scanButton: {
    backgroundColor: '#2ecc71',
  },
  historyButton: {
    backgroundColor: '#3498db',
  },
  infoButton: {
    backgroundColor: '#f39c12',
  },
  exitButton: {
    backgroundColor: '#e74c3c',
  },
  medalContainer: {
  alignItems: 'center',
  padding: 14,  // antes 20
  marginTop: 20,  // antes 25
  borderRadius: 16,
  width: '90%',
  backgroundColor: '#f0f3f4',
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
},
  medalEmoji: {
  fontSize: 45, // antes 60
  marginBottom: 8,
},
medalText: {
  fontSize: 16,  // antes 18
  fontWeight: 'bold',
  color: '#2c3e50',
  textAlign: 'center',
},

  medalSubtext: {
  fontSize: 13,  // antes 14
  color: '#7f8c8d',
  marginTop: 4,
  textAlign: 'center',
},
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});