import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Text, Alert, TouchableOpacity, Image, ScrollView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system';
import * as ImageManipulator from 'expo-image-manipulator';

const UserCamara = ({ route, navigation }) => {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedImage, setCapturedImage] = useState(null);
  const [processedImagePath, setProcessedImagePath] = useState(null);
  const userName = route.params?.userName || "Usuario";

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission]);

  const handleCapture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync({ skipProcessing: true });

        const screenWidth = photo.width;
        const screenHeight = photo.height;

          // Usa proporciones en vez de valores fijos
         const cropWidth = screenWidth * 0.5;  // por ejemplo, 50% del ancho
        const cropHeight = screenHeight * 0.8; // por ejemplo, 80% del alto


        
        const cropRegion = {
           originX: (screenWidth - cropWidth) / 2,
           originY: (screenHeight - cropHeight) / 2,
            width: cropWidth,
          height: cropHeight,
          };

        const manipulatedImage = await ImageManipulator.manipulateAsync(
          photo.uri,
          [{ crop: cropRegion }],
          { compress: 1, format: ImageManipulator.SaveFormat.PNG }
        );

        const timestamp = new Date().toISOString().replace(/[-:.]/g, '');
        const newPath = `${FileSystem.documentDirectory}foto_${timestamp}.png`;
        await FileSystem.moveAsync({ from: manipulatedImage.uri, to: newPath });

        setCapturedImage(photo.uri);
        setProcessedImagePath(newPath);

      } catch (error) {
        console.error('Error al capturar imagen:', error);
        Alert.alert('Error', 'No se pudo capturar la imagen.');
      }
    }
  };

  const sendImage = () => {
    Alert.alert( '📸 ¡Foto capturada con éxito!',
  `La imagen que capturaste, ${userName}, ha sido enfocada correctamente. 🌿\n\nPrepárate para ver el poder de *Rekibi* en acción ♻️\n\nEn solo segundos, sabrás cómo mantener un mundo más limpio y consciente. 💚🌍`);
    navigation.navigate('UserScanner', {
      imagePath: processedImagePath,
      userName: userName,
    });
  };

  if (!permission) return <View style={styles.center}><Text>Verificando permisos...</Text></View>;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>No se ha otorgado permiso para la cámara</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Solicitar permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {!capturedImage ? (
          <>
            <Text style={styles.infoText}>🌿 Enfoca bien el residuo dentro del recuadro</Text>
            <View style={styles.cameraContainer}>
              <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} />
              <View style={styles.overlay}>
                <View style={styles.redBox} />
              </View>
            </View>
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
                <Text style={styles.buttonText}>📸 Capturar Imagen</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.warningText}>⚠️ Sirve únicamente con un solo residuo. Tener en consideración.</Text>
          </>
        ) : (
          <>
            <View style={styles.confirmationContainer}>
              <Text style={styles.confirmationText}>
                ¿Estás seguro que la imagen contiene únicamente un solo residuo?
              </Text>

              {/* Vista previa de la imagen */}
              <Image source={{ uri: processedImagePath }} style={styles.previewImage} />

              <Text style={styles.warningText}>
                ⚠️ Sirve únicamente con un solo residuo. Tener en consideración.
              </Text>

              <View style={styles.buttonGroup}>
                <TouchableOpacity
                  style={[styles.captureButton, { backgroundColor: '#27ae60' }]}
                  onPress={sendImage}>
                  <Text style={styles.buttonText}>✅ Mandar Foto</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.captureButton, { backgroundColor: '#e74c3c' }]}
                  onPress={() => setCapturedImage(null)}>
                  <Text style={styles.buttonText}>🔁 Volver a Capturar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
};

export default UserCamara;

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#eafaf1',
  },
  container: {
    flex: 1,
    paddingBottom: 30,
  },
  infoText: {
    textAlign: 'center',
    padding: 10,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
    backgroundColor: '#dff5e3',
  },
  cameraContainer: {
    height: 500,
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  redBox: {
    width: 200,
    height: 400,
    borderColor: 'red',
    borderWidth: 3,
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  buttonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#dff5e3',
  },
  captureButton: {
    backgroundColor: '#2ecc71',
    padding: 14,
    borderRadius: 10,
    width: '70%',
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  permissionButton: {
    backgroundColor: '#27ae60',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  warningText: {
    textAlign: 'center',
    color: 'white',
    backgroundColor: '#c0392b',
    padding: 8,
    fontWeight: 'bold',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 6,
  },
  confirmationContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  confirmationText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  previewImage: {
    width: '100%',
    height: 400,
    borderRadius: 10,
    marginBottom: 15,
    resizeMode: 'contain',
  },
  buttonGroup: {
    marginTop: 20,
    gap: 10,
    alignItems: 'center',
  },
});
