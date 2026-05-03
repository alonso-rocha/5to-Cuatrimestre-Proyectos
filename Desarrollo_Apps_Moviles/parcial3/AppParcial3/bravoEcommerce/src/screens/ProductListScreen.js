import { View, FlatList, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';

export default function ProductListScreen({ navigation }) {

  const products = [
    {
      name: "Corte Premium",
      price: 180,
      image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70",
      description: "Corte profesional con estilo moderno.",
    },
    {
      name: "Barba Premium",
      price: 120,
      image: "https://images.unsplash.com/photo-1593702288056-fd2b4d3c6a5e",
      description: "Perfilado y cuidado de barba.",
    },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={({ item }) => (
          <ProductCard product={item} navigation={navigation} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
});