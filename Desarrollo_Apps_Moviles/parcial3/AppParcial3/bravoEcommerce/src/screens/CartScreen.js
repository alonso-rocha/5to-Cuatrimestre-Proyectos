import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function CartScreen({ cart, setCart }) {

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Carrito</Text>

      <FlatList
        data={cart}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={{ color: "#fff" }}>{item.name} - ${item.price}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Carrito vacío</Text>}
      />

      <Text style={styles.total}>Total: ${total}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setCart([])}>
        <Text style={styles.buttonText}>Vaciar carrito</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", padding: 20 },

  title: { color: "#fff", fontSize: 22 },

  item: {
    flexDirection: "row",
    marginTop: 10,
  },

  image: { width: 50, height: 50 },

  empty: { color: "#aaa", marginTop: 20 },

  total: { color: "#00ff88", marginTop: 20 },

  button: {
    backgroundColor: "red",
    padding: 10,
    marginTop: 10,
  },

  buttonText: { color: "#fff", textAlign: "center" },
});