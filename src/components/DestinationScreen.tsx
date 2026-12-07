import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type Props = { title: string; description: string };

export default function DestinationScreen({ title, description }: Props) {
  return (
    <View style={styles.container}>
      <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={22} color="#173F2A" />
      </Pressable>
      <View style={styles.content}>
        <Ionicons name="construct-outline" size={42} color="#245C3A" />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Pressable accessibilityRole="button" onPress={() => router.replace("/")} style={styles.homeButton}>
          <Text style={styles.homeText}>Back to Home</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F7F2", padding: 22 },
  back: { marginTop: 34, width: 45, height: 45, borderRadius: 14, backgroundColor: "white", alignItems: "center", justifyContent: "center" },
  content: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 18 },
  title: { color: "#173F2A", fontSize: 25, fontWeight: "800", marginTop: 18, textAlign: "center" },
  description: { color: "#829087", fontSize: 15, lineHeight: 22, marginTop: 10, textAlign: "center" },
  homeButton: { backgroundColor: "#245C3A", paddingVertical: 15, paddingHorizontal: 24, borderRadius: 14, marginTop: 26 },
  homeText: { color: "white", fontWeight: "700", fontSize: 15 },
});
