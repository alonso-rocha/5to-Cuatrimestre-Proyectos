import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ product, navigation }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("ProductDetail", product)
      }
    >
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.name}>{product.name}</Text>

      <Text style={styles.price}>${product.price}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e1e1e",
    padding: 10,
    borderRadius: 15,
    margin: 10,
    elevation: 5,
    alignItems: "center",
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
  },

  name: {
    color: "#fff",
    marginTop: 10,
  },

  price: {
    color: "#00ff88",
    fontWeight: "bold",
  },
});