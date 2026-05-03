import React from "react";
import { ScrollView, Text, StyleSheet, Image } from "react-native";
import { Video } from "expo-av";

export default function GalleryScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Galería y evidencia</Text>
      <Text style={styles.note}>
        Evidencias reales del armado, pruebas y competencia del carrito seguidor de línea.
      </Text>

      <Text style={styles.section}>Construcción del prototipo</Text>

      <Image source={require("../../assets/car/construccion1.jpg")} style={styles.image} />
      <Image source={require("../../assets/car/construccion2.jpg")} style={styles.image} />

      <Text style={styles.section}>Carrito terminado</Text>

      <Image source={require("../../assets/car/terminado.jpg")} style={styles.image} />

      <Text style={styles.section}>Prueba en pista en casa</Text>

      <Video
        source={require("../../assets/car/pista.mp4")}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        isLooping
      />

      <Text style={styles.section}>Participación en competencia</Text>

      <Video
        source={require("../../assets/car/competencia.mp4")}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        isLooping
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 16 },
  title: {
    color: "#00ff9f",
    fontSize: 25,
    fontWeight: "900",
    marginBottom: 8,
  },
  note: {
    color: "#94a3b8",
    marginBottom: 16,
    lineHeight: 22,
  },
  section: {
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 16,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: 210,
    borderRadius: 14,
    marginBottom: 12,
    resizeMode: "cover",
  },
  video: {
    width: "100%",
    height: 230,
    borderRadius: 14,
    marginBottom: 16,
    backgroundColor: "#000",
  },
});