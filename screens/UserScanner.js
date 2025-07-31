import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image, Button, ScrollView } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { db } from '../database/firebase';
import { collection, addDoc } from 'firebase/firestore';

import verde from '../assets/contenedores/verde.jpg';
import azul from '../assets/contenedores/azul.jpg';
import amarillo from '../assets/contenedores/amarillo.jpg';
import gris from '../assets/contenedores/gris.jpg';
import cafe from '../assets/contenedores/cafe.jpg';
import negro from '../assets/contenedores/negro.jpg';

const residuoInfo = {
  biodegradable: {
    label: '♻️ ORGÁNICO',
    contenedor: 'CONTENEDOR VERDE',
    tiempo: '2 a 6 semanas',
    color: '#27ae60',
    image: verde,
  },
  plastic: {
    label: '🧴 PLÁSTICO',
    contenedor: 'CONTENEDOR AZUL',
    tiempo: '450 años',
    color: '#2980b9',
    image: azul,
  },
  metal: {
    label: '🔩 METAL',
    contenedor: 'CONTENEDOR AMARILLO',
    tiempo: '200 a 500 años',
    color: '#f1c40f',
    image: amarillo,
  },
  cardboard: {
    label: '📦 CARTÓN',
    contenedor: 'CONTENEDOR GRIS',
    tiempo: '2 meses',
    color: '#7f8c8d',
    image: gris,
  },
  paper: {
    label: '📄 PAPEL',
    contenedor: 'CONTENEDOR GRIS',
    tiempo: '2 a 5 meses',
    color: '#7f8c8d',
    image: gris,
  },
  glass: {
    label: '🍾 VIDRIO',
    contenedor: 'CONTENEDOR CAFÉ',
    tiempo: 'Más de 4000 años',
    color: '#8B4513',
    image: cafe,
  },
  unknown: {
    label: '🗑️ OTROS DESECHOS',
    contenedor: 'CONTENEDOR NEGRO',
    tiempo: 'Desconocido',
    color: '#000',
    image: negro,
  },
};

const UserScanner = ({ route, navigation }) => {
  const { imagePath, userName } = route.params;
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fechaHoraActual, setFechaHoraActual] = useState('');

  useEffect(() => {
    const analyzeImage = async () => {
      try {
        const base64 = await FileSystem.readAsStringAsync(imagePath, {
          encoding: FileSystem.EncodingType.Base64,
        });

        const response = await fetch(
          'https://serverless.roboflow.com/waste-classifier-louut/1?api_key=CyNG9ogLIk9zA7DVecta',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: base64,
          }
        );

        const data = await response.json();
        const result = data.predictions?.[0];
        const className = result?.class || 'unknown';
        const confidence = result?.confidence || 0;

        const finalClass = confidence >= 0.3 ? className : 'unknown';
        const now = new Date();
        const fechaHora = now.toLocaleString();
        setFechaHoraActual(fechaHora);

        const info = residuoInfo[finalClass] || residuoInfo['unknown'];

        setPrediction({ class: finalClass, confidence });

        // Guardar en Firebase
        await addDoc(collection(db, 'Residuos'), {
          username: userName,
          fechaHora: fechaHora,
          clase: finalClass,
          contenedor: info.contenedor,
          tiempoDescomposicion: info.tiempo,
          confianza: confidence,
        });

      } catch (error) {
        console.error('Error al analizar imagen:', error);
        setPrediction({ class: 'error', confidence: 0 });
      } finally {
        setLoading(false);
      }
    };

    analyzeImage();
  }, [imagePath]);

  const getResiduoData = () => {
    if (!prediction || prediction.class === 'error') return residuoInfo['unknown'];
    return residuoInfo[prediction.class] || residuoInfo['unknown'];
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2ecc71" />
        <Text style={{ color: '#2ecc71' }}>Analizando imagen...</Text>
      </View>
    );
  }

  const { label, contenedor, tiempo, color, image } = getResiduoData();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.welcomeText}>🌱 BIENVENIDO, {userName}</Text>
      <Text style={[styles.labelText, { color }]}>{label}</Text>
      <Image source={image} style={styles.containerImage} />
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>🗑 {contenedor}</Text>
        <Text style={styles.infoSub}>🕒 Descomposición: {tiempo}</Text>
        <Text style={styles.infoSub}>📅 Fecha y hora: {fechaHoraActual}</Text>
      </View>
      <View style={styles.buttonRow}>
        <Button
          title="📸 Tomar otra foto"
          onPress={() => navigation.navigate("UserCamara", { userName })}
          color="#27ae60"
        />
        <View style={{ height: 10 }} />
        <Button
          title="🏠 Volver al menú"
          onPress={() => navigation.navigate("UsersList", { userName })}
          color="#2c3e50"
        />
      </View>
    </ScrollView>
  );
};

export default UserScanner;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#eafaf1',
    flexGrow: 1,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#27ae60',
    textAlign: 'center',
  },
  labelText: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  containerImage: {
    width: 220,
    height: 220,
    resizeMode: 'contain',
    marginVertical: 15,
    borderRadius: 10,
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    width: '100%',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#2d3436',
  },
  infoSub: {
    fontSize: 16,
    marginBottom: 6,
    color: '#2d3436',
  },
  buttonRow: {
    width: '100%',
    flexDirection: 'column',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eafaf1',
  },
});