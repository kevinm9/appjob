import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const InfoScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <MaterialIcons name="person" size={80} color="#e53935" />
        <Text style={styles.title}>Desarrollador</Text>
        <Text style={styles.subtitle}>Kevin Mosquera Coronel</Text>
        <Text style={styles.text}>
          Fullstack Developer
        </Text>
        <Text style={styles.text}>Email: kevin.mosquera.coronel@gmail.com</Text>
        <Text style={styles.text}>GitHub: https://github.com/kevinm9</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 12,
    color: "#e53935",
  },
  subtitle: {
    fontSize: 18,
    marginVertical: 6,
    color: "#333",
  },
  text: {
    fontSize: 15,
    color: "#555",
    marginBottom: 4,
    textAlign: "center",
  },
});

export default InfoScreen;
