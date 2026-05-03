import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>

      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.storeName}>
        Bravo E-commerce
      </Text>

      <Image 
        source={{ uri: "https://images.unsplash.com/photo-1622288432450-277d0fef5ed6" }}
        style={styles.banner}
      />

      <Text style={styles.sectionTitle}>
        Productos destacados
      </Text>
      
      <View style={styles.productsContainer}>

        <View style={styles.productCard}>
          <Image
            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKL4VJuiMOIYeoBcscnEfuqUmrWt2z0nLqRA&s" }}
            style={styles.productImage}
          />
          <Text style={styles.productName}>Corte de Cabello</Text>
        </View>

        <View style={styles.productCard}>
          <Image
            source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXsJ18rBhTkmR6PGGyl5SNEX19kw6F_8NjhQ&s" }}
            style={styles.productImage}
          />
          <Text style={styles.productName}>Arreglo de barba</Text>
        </View>

      </View>

      <Image
        source={{ uri: "https://picsum.photos/600/200" }}
        style={styles.banner}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Products")}
      >
        <Text style={styles.buttonText}>Ver productos</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e1e",
  },

  logo: {
    width: 150,
    height: 150,
    alignSelf: "center",
    marginTop: 20,
    resizeMode: "contain",
  },

  storeName: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
  },

  banner: {
    width: "90%",
    height: 150,
    alignSelf: "center",
    borderRadius: 10,
    marginTop: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginLeft: 20,
  },

  productsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  productCard: {
    backgroundColor: "#ffffff",
    padding: 10,
    borderRadius: 10,
    width: "40%",
    alignItems: "center",
  },

  productImage: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },

  productName: {
    fontSize: 16,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#007BFF",
    marginTop: 30,
    marginHorizontal: 40,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});