import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import * as DocumentPicker from "expo-document-picker";

import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/types";

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen({
  navigation,
}: {
  navigation: HomeScreenNavigationProp;
}) {
  const pickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["text/csv", "application/pdf"],
      });

      // Full type guard
      if (
        !result ||
        !result.assets ||
        !Array.isArray(result.assets) ||
        result.assets.length === 0 ||
        !result.assets[0]
      ) {
        throw new Error("No valid file selected.");
      }

      const file = result.assets[0];

      if (file.size && file.size > 0) {
        console.log("File selected:", file.uri);

        if (typeof file.uri === "string") {
          navigation.navigate("Chart", { fileUri: file.uri });
        } else {
          console.error("Invalid file URI:", file.uri);
          Alert.alert("Error", "Invalid file selected.");
        }
      } else {
        console.log("File size is zero or file selection was canceled.");
      }
    } catch (error) {
      console.error("Error picking file:", error);
      Alert.alert("Error", "An error occurred while selecting the file.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bank Statement Analyzer</Text>
      <TouchableOpacity style={styles.button} onPress={pickFile}>
        <Text style={styles.buttonText}>Upload File</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 40,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
