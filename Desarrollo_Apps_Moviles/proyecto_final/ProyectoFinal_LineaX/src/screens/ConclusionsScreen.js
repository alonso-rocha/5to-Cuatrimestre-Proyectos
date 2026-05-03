import React from "react";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { conclusions } from "../data/projectData";

export default function ConclusionsScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Conclusiones</Text>

      {conclusions.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.number}>{index + 1}</Text>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 16 },
  title: {
    color: "#00ff9f",
    fontSize: 25,
    fontWeight: "900",
    marginBottom: 16,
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
  number: {
    color: "#00ff9f",
    fontSize: 22,
    fontWeight: "900",
    marginRight: 14,
  },
  text: {
    color: "#e2e8f0",
    flex: 1,
    lineHeight: 23,
  },
});