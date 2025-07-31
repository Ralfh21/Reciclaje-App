import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';

const PantallaInicio = ({ navigation }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 10000,
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      navigation.replace('UsersOptions');
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const widthInterpolated = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <Text style={styles.leafTopLeft}>🌿</Text>
      <Text style={styles.leafTopRight}>🌿</Text>

      <Image
        source={require('../assets/logo.jpg')}
        style={styles.logo}
        resizeMode="contain"
      />

      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <Animated.View
            style={[styles.progressBar, { width: widthInterpolated }]}
          />
        </View>
      </View>

      <Text style={styles.loadingText}>Cargando...</Text>

      <Text style={styles.leafBottomLeft}>🌱</Text>
      <Text style={styles.leafBottomRight}>🍃</Text>
    </View>
  );
};

export default PantallaInicio;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9f7ef', // verde claro ecológico
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    position: 'relative',
  },
  logo: {
    width: 250,
    height: 120,
    marginBottom: 50,
  },
  progressContainer: {
    width: '100%',
    height: 20,
    marginBottom: 20,
  },
  progressBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#c8e6c9',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2ecc71', // verde ecológico
  },
  loadingText: {
    fontSize: 20,
    color: '#145A32',
    fontWeight: 'bold',
    textShadowColor: '#a3d9a5',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  // Iconos de hojas decorativas
  leafTopLeft: {
    position: 'absolute',
    top: 40,
    left: 20,
    fontSize: 26,
  },
  leafTopRight: {
    position: 'absolute',
    top: 40,
    right: 20,
    fontSize: 26,
  },
  leafBottomLeft: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    fontSize: 24,
  },
  leafBottomRight: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    fontSize: 24,
  },
});  