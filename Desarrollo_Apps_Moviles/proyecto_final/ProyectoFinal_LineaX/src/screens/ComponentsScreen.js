import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { components } from "../data/projectData";

export default function ComponentsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Componentes y materiales</Text>

      <FlatList
        data={components}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Ionicons name={item.icon} size={32} color="#00ff9f" />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.function}>{item.function}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 16 },
  title: {
    color: "#00ff9f",
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 14,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#0d1324",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  info: { flex: 1, marginLeft: 14 },
  name: {
    color: "#e2e8f0",
    fontSize: 18,
    fontWeight: "800",
  },
  function: {
    color: "#94a3b8",
    marginTop: 6,
    lineHeight: 21,
  },
});