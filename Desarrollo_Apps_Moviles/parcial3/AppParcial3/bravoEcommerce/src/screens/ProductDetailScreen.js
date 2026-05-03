import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductDetailScreen({ route, cart, setCart, navigation }) {

  const { name, price, image, description } = route.params;

  return (
    <View style={styles.container}>

      <Image source={{ uri: image }} style={styles.image} />

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>${price}</Text>
      <Text style={styles.description}>{description}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setCart([...cart, { name, price, image }]);
          alert("Agregado al carrito");
        }}
      >
        <Text style={styles.buttonText}>Agregar al carrito</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.back}
        onPress={() => navigation.goBack()}
      >
        <Text style={{ color: "#fff" }}>Regresar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },

  image: {
    width: "100%",
    height: 250,
    borderRadius: 10,
  },

  name: {
    fontSize: 22,
    color: "#fff",
    marginTop: 10,
  },

  price: {
    color: "#00ff88",
    fontSize: 18,
  },

  description: {
    color: "#ccc",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#8B5E3C",
    padding: 15,
    marginTop: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  back: {
    marginTop: 10,
    alignItems: "center",
  },
});