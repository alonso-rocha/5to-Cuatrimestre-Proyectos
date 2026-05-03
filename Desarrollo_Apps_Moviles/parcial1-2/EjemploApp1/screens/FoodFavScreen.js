import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView
} from "react-native";

export default function FoodFavScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Comidas favoritas</Text>

      <Text style={styles.text}>
        Estas son algunas de mis comidas favoritas.
      </Text>

      <Image
        style={styles.image}
        source={{
          uri: "https://realdeoaxaca.com/cdn/shop/products/IMG_0928_1400x.jpg?v=1501247302",
        }}
      />
      <Image
        style={styles.image}
        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHA83KUkZL_J-d9CZ8t6MOJ_G7p-svPKKn0g&s" }}
      />
      <Image
        style={styles.image}
        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaEe7bx0uEEk4tl258o8KvxX_GBvmLo3yi2w&s" }}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AboutMe")}
      >
        <Text style={styles.buttonText}>Volver</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    color: "#38bdf8",
    fontSize: 22,
    marginBottom: 10,
    fontWeight: "bold",
  },
  text: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  image: {
    width: 220,
    height: 130,
    borderRadius: 10,
    marginBottom: 15,
    resizeMode: "cover",
  },
  button: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#38bdf8",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "bold",
  },
});