// src/screens/UserFases.js
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

import verde from '../assets/contenedores/verde.jpg';
import azul from '../assets/contenedores/azul.jpg';
import amarillo from '../assets/contenedores/amarillo.jpg';
import gris from '../assets/contenedores/gris.jpg';
import cafe from '../assets/contenedores/cafe.jpg';
import negro from '../assets/contenedores/negro.jpg';

const materiales = [
  {
    nombre: '♻️ Orgánico (Biodegradable)',
    color: '#27ae60',
    contenedor: 'Verde',
    descripcion: 'Restos de comida, cáscaras, hojas, desechos naturales.',
    imagen: verde,
  },
  {
    nombre: '🧴 Plástico',
    color: '#2980b9',
    contenedor: 'Azul',
    descripcion: 'Botellas, empaques plásticos.',
    imagen: azul,
  },
  {
    nombre: '🔩 Metal',
    color: '#f1c40f',
    contenedor: 'Amarillo',
    descripcion: 'Latas, piezas metálicas reciclables.',
    imagen: amarillo,
  },
  {
    nombre: '📦 Cartón',
    color: '#7f8c8d',
    contenedor: 'Gris',
    descripcion: 'Cajas, empaques de cartón limpio.',
    imagen: gris,
  },
  {
    nombre: '📄 Papel',
    color: '#95a5a6',
    contenedor: 'Gris',
    descripcion: 'Hojas impresas, periódicos, cuadernos usadas.',
    imagen: gris,
  },
  {
    nombre: '🍾 Vidrio',
    color: '#8B4513',
    contenedor: 'Café',
    descripcion: 'Botellas, frascos, vasos rotos sin etiquetas.',
    imagen: cafe,
  },
  {
    nombre: '🗑️ Otros Desechos',
    color: '#000',
    contenedor: 'Negro',
    descripcion: 'Desechos que no pueden clasificarse como reciclables.',
    imagen: negro,
  },
];

const pasos = [
  '1️⃣ Accede con tu usuario.',
  '2️⃣ Selecciona “Escanear Residuo”.',
  '3️⃣ ⚠️ Asegúrate de que en la foto haya **solo un residuo**. Si hay varios, la clasificación se centrará en el de mayor tamaño y no será tan exacta.',
  '4️⃣ Toma una foto clara del residuo, bien enfocado y con buena luz.',
  '5️⃣ La app clasificará automáticamente el tipo.',
  '6️⃣ Recibe el color del contenedor correcto.',
  '7️⃣ Deposita el residuo en el contenedor indicado.',
  '8️⃣ Consulta el historial de reciclaje cuando quieras.',
];
const UserFases = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🌍 Cómo Clasificar los Residuos</Text>

      <Text style={styles.subHeader}>♻️ Tipos de Materiales y Contenedores:</Text>
      {materiales.map((item, index) => (
        <View key={index} style={[styles.card, { borderLeftColor: item.color }]}>
          <Image source={item.imagen} style={styles.image} />
          <View style={styles.textContainer}>
            <Text style={[styles.materialTitle, { color: item.color }]}>{item.nombre}</Text>
            <Text style={styles.description}>🗑 Contenedor: {item.contenedor}</Text>
            <Text style={styles.description}>{item.descripcion}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.subHeader}>📋 Pasos para Clasificar con la App:</Text>
      {pasos.map((paso, index) => (
        <Text key={index} style={styles.paso}>{paso}</Text>
      ))}

      <Text style={styles.footer}>💚 ¡Gracias por cuidar el planeta con nosotros!</Text>
    </ScrollView>
  );
};

export default UserFases;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eafaf1',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ecc71',
    textAlign: 'center',
    marginBottom: 16,
  },
  subHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginVertical: 10,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 12,
    padding: 10,
    borderLeftWidth: 5,
    elevation: 2,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'cover',
    borderRadius: 10,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  materialTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 14,
    marginTop: 2,
    color: '#34495e',
  },
  paso: {
    fontSize: 16,
    backgroundColor: '#d5f5e3',
    padding: 10,
    borderRadius: 10,
    marginVertical: 4,
  },
  footer: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 20,
    color: '#27ae60',
  },
});