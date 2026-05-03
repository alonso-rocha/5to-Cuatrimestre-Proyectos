import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image source={{ uri: "https://picsum.photos/200" }} style={styles.image} />
      <Text style={styles.name}>Alonso</Text>
      <Text style={{ color: "#aaa" }}>alonso@email.com</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  name: {
    color: "#fff",
    fontSize: 20,
  },
});