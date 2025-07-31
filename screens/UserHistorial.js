import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../database/firebase';
import { PieChart } from 'react-native-chart-kit';
import LottieView from 'lottie-react-native';
import { ScrollView } from 'react-native-gesture-handler'; // 👈 Asegúrate de tenerlo instalado
import { Text as SVGText } from 'react-native-svg';

const classStyles = {
  biodegradable: { label: '♻️ ORGANICO', color: '#2ecc71' },
  cardboard: { label: '📦 CARTON', color: '#d35400' },
  glass: { label: '🍾 VIDRIO', color: '#3498db' },
  metal: { label: '🔩 METAL', color: '#7f8c8d' },
  plastic: { label: '🧴 PLASTICO', color: '#9b59b6' },
  paper: { label: '📄 PAPEL', color: '#f1c40f' },
  unknown: { label: '❓ DESCONOCIDO', color: '#95a5a6' },
};

const screenWidth = Dimensions.get('window').width;

const UserHistorial = ({ route }) => {
  const { userName } = route.params;
  const [residuos, setResiduos] = useState([]);
  const [filteredResiduos, setFilteredResiduos] = useState([]);
  const [selectedClass, setSelectedClass] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResiduos = async () => {
      try {
        const residuosRef = collection(db, 'Residuos');
        const q = query(residuosRef, where('username', '==', userName));
        const snapshot = await getDocs(q);

        const lista = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        setResiduos(lista.reverse());
        setFilteredResiduos(lista.reverse());
      } catch (error) {
        console.error("Error al cargar historial:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResiduos();
  }, [userName]);

  useEffect(() => {
    if (selectedClass === 'all') {
      setFilteredResiduos(residuos);
    } else {
      setFilteredResiduos(residuos.filter(r => r.clase === selectedClass));
    }
  }, [selectedClass, residuos]);

  const calcularPorcentajes = (residuos) => {
    const total = residuos.length;
    const conteo = {};

    residuos.forEach(({ clase }) => {
      conteo[clase] = (conteo[clase] || 0) + 1;
    });

    return Object.entries(conteo).map(([key, value]) => {
      const porcentaje = ((value / total) * 100).toFixed(1);
      return {
        name: `${classStyles[key]?.label || '❓ DESCONOCIDO'} (${porcentaje}%)`,
        clase: key,
        population: value,
        color: classStyles[key]?.color || '#7f8c8d',
        legendFontColor: '#34495e',
        legendFontSize: 14,
      };
    });
  };

  const obtenerRecomendacion = (residuos) => {
    const total = residuos.length;
    const conteo = {};

    residuos.forEach(({ clase }) => {
      conteo[clase] = (conteo[clase] || 0) + 1;
    });

    const tipoMasFrecuente = Object.entries(conteo).sort((a, b) => b[1] - a[1])[0];
    const [tipo, cantidad] = tipoMasFrecuente;
    const porcentaje = (cantidad / total) * 100;

    if (porcentaje >= 40) {
    switch (tipo) {
     case 'plastic':
        return '♻️ Estás generando mucho plástico. Usa botellas reutilizables y evita plásticos de un solo uso.';
    case 'glass':
      return '🍾 Mucho vidrio detectado. Recuerda que el vidrio puede tardar más de 4000 años en descomponerse.';
    case 'biodegradable':
      return '🌱 ¡Genial! Muchos residuos orgánicos. Estás cuidando el planeta.';
    case 'cardboard':
      return '📦 El cartón puede reciclarse varias veces. Aplástalo y mantenlo seco para facilitar el reciclaje.';
    case 'paper':
      return '📄 Mucho papel detectado. Reduce el consumo imprimiendo solo lo necesario y reutiliza las hojas.';
    case 'metal':
      return '🔩 Mucho metal encontrado. Recuerda que el aluminio y otros metales son 100% reciclables.';
    case 'unknown':
      return '❓ Residuo no identificado. Intenta capturarlo con mejor luz o verificar su tipo antes de desecharlo.';
    default:
      return '💡 Intenta reducir tu huella ecológica con pequeñas acciones cotidianas.';
    }
    }

    return '💚 Vas por buen camino. Sigue clasificando tus residuos para cuidar el planeta.';
  };

  const renderItem = ({ item }) => {
    const style = classStyles[item.clase] || classStyles.unknown;
    return (
      <View style={styles.card}>
        <Text style={[styles.clase, { color: style.color }]}>{style.label}</Text>
        <Text style={styles.label}><Text style={styles.bold}>Confianza:</Text> {(item.confianza * 100).toFixed(2)}%</Text>
        <Text style={styles.label}><Text style={styles.bold}>Contenedor:</Text> {item.contenedor}</Text>
        <Text style={styles.label}><Text style={styles.bold}>Tiempo de descomposición:</Text> {item.tiempoDescomposicion}</Text>
        <Text style={styles.fecha}>{item.fechaHora}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#27ae60" />
        <Text style={{ color: '#2ecc71' }}>Cargando historial ecológico...</Text>
      </View>
    );
  }

  if (residuos.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#27ae60' }}>No se encontraron residuos para {userName}.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🌿 Historial ecológico de {userName}</Text>

      <Picker
        selectedValue={selectedClass}
        style={styles.picker}
        onValueChange={(itemValue) => setSelectedClass(itemValue)}
      >
        <Picker.Item label="🗂️ Ver todos los residuos" value="all" />
        {Object.entries(classStyles).map(([key, value]) => (
          <Picker.Item key={key} label={value.label} value={key} />
        ))}
      </Picker>

      {filteredResiduos.length === 0 ? (
        <View style={styles.center}>
          <Text style={{ color: '#27ae60' }}>No se encontraron residuos de tipo seleccionado.</Text>
        </View>
      ) : (
        filteredResiduos.map((item) => {
          const style = classStyles[item.clase] || classStyles.unknown;
          return (
            <View style={styles.card} key={item.id}>
              <Text style={[styles.clase, { color: style.color }]}>{style.label}</Text>
  
              <Text style={styles.label}>
                <Text style={styles.bold}>Contenedor:</Text> {item.contenedor || 'No disponible'}
              </Text>
              <Text style={styles.label}>
                <Text style={styles.bold}>Tiempo de descomposición:</Text> {item.tiempoDescomposicion || 'No disponible'}
              </Text>
              <Text style={styles.fecha}>{item.fechaHora || 'Fecha no disponible'}</Text>
            </View>
          );
        })
      )}

      <View style={{  marginTop: 5, alignItems: 'center'  }}>
        <Text style={styles.subtitle}>📊 Porcentaje por tipo de residuo</Text>
        <PieChart
  data={calcularPorcentajes(residuos)}
  width={screenWidth - 30}  // Reducido el tamaño del ancho
  height={120}  // Reducido el tamaño de la altura
  chartConfig={{
    backgroundColor: '#eafaf1',
    backgroundGradientFrom: '#eafaf1',
    backgroundGradientTo: '#eafaf1',
    decimalPlaces: 1,
    color: () => '#2d3436',
    labelColor: () => '#34495e',
  }}
  accessor="population"
  backgroundColor="transparent"
  paddingLeft="-40"  // 👈 Acerca las leyendas al gráfico
  absolute
/>
      </View>
<View style={{ marginTop: 20, alignItems: 'center' }}>
  <Text style={styles.subtitle}>🏅 Tu medalla ecológica</Text>
  {residuos.length >= 30 ? (
    <>
      <LottieView
        source={require('../assets/confetti.json')} // 🎉 Asegúrate de tener esta animación en assets
        autoPlay
        loop
        style={{ width: 200, height: 200 }}
      />
      <Text style={styles.medalText}>🥇 ¡Medalla de ORO!</Text>
      <Text style={styles.medalMessage}>
        ¡Increíble {userName}! Has reciclado más de 30 residuos. Eres un héroe ecológico. 🌍💪
      </Text>
    </>
  ) : residuos.length >= 20 ? (
    <>
      <LottieView
        source={require('../assets/celebration.json')}
        autoPlay
        loop
        style={{ width: 200, height: 200 }}
      />
      <Text style={styles.medalText}>🥈 ¡Medalla de PLATA!</Text>
      <Text style={styles.medalMessage}>
        ¡Excelente {userName}! Más de 20 residuos reciclados. Sigue así y llegarás al oro. 🌱👏
      </Text>
    </>
  ) : residuos.length >= 10 ? (
    <>
      <LottieView
        source={require('../assets/sparkle.json')}
        autoPlay
        loop
        style={{ width: 180, height: 180 }}
      />
      <Text style={styles.medalText}>🥉 ¡Medalla de BRONCE!</Text>
      <Text style={styles.medalMessage}>
        ¡Buen comienzo {userName}! Has reciclado más de 10 residuos. ¡El planeta te lo agradece! 🍃✨
      </Text>
    </>
  ) : (
    <>
      <Text style={{ fontSize: 16, color: '#2d3436', textAlign: 'center', marginVertical: 10 }}>
        Aún no tienes medallas. ¡Sigue reciclando para ganar tu primera! 🏁
      </Text>
    </>
  )}
</View>
      <View style={{ marginTop: 20 }}>
        <Text style={styles.subtitle}>🌟 Recomendación ecológica</Text>
        <Text style={styles.recommendation}>{obtenerRecomendacion(residuos)}</Text>
      </View>

      <View style={{ marginTop: 30, alignItems: 'center' }}>
        <LottieView
          source={require('../assets/eco-earth.json')}
          autoPlay
          loop
          style={{ width: 200, height: 200 }}
        />
        <Text style={{ fontSize: 16, color: '#27ae60', marginTop: 10 }}>
          ¡Gracias por cuidar el planeta! 🌍
        </Text>
      </View>
    </ScrollView>
  );
};

export default UserHistorial;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#eafaf1',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ecc71',
    textAlign: 'center',
    marginBottom: 10,
  },
  picker: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2ecc71',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e8449',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 6,
    borderLeftColor: '#2ecc71',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  clase: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    marginBottom: 4,
    color: '#2d3436',
  },
  bold: {
    fontWeight: 'bold',
    color: '#1e8449',
  },
  fecha: {
    fontSize: 13,
    color: '#7f8c8d',
    marginTop: 8,
    textAlign: 'right',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  recommendation: {
    fontSize: 16,
    color: '#2d3436',
    padding: 10,
    backgroundColor: '#dff9fb',
    borderRadius: 10,
    marginBottom: 15,
  },
  medalText: {
  fontSize: 22,
  fontWeight: 'bold',
  color: '#27ae60',
  marginTop: 10,
  textAlign: 'center',
},
medalMessage: {
  fontSize: 16,
  color: '#34495e',
  marginTop: 5,
  paddingHorizontal: 20,
  textAlign: 'center',
},
});