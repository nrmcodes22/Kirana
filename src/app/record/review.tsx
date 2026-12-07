import React from "react";
import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function ReviewScreen() {
  const { type, rawText, audioUri } = useLocalSearchParams<{
    type?: string;
    rawText?: string;
    audioUri?: string;
  }>();
  const billType = type === "PURCHASE" ? "Purchase" : "Sales";
  const transcript = typeof rawText === "string" ? rawText.trim() : "";
  const recording = typeof audioUri === "string" ? audioUri : "";

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={23} color="#173F2A" />
      </Pressable>

      <Text style={styles.eyebrow}>{billType.toUpperCase()} BILL</Text>
      <Text style={styles.title}>Review your voice entry</Text>
      <Text style={styles.subtitle}>
        Check the words recognized from your recording before continuing.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recognized words</Text>
        <Text style={styles.transcript}>
          {transcript || "No speech was recognized. Go back and try recording again."}
        </Text>
      </View>

      {recording ? (
        <View style={styles.audioRow}>
          <Ionicons name="checkmark-circle" size={21} color="#245C3A" />
          <Text style={styles.audioText}>Audio recording saved on this device.</Text>
        </View>
      ) : (
        <Text style={styles.note}>
          The transcript is available. This device did not provide a saved audio clip.
        </Text>
      )}

      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Record again</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 58,
    backgroundColor: "#F6F7F2",
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  eyebrow: {
    color: "#245C3A",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.6,
  },
  title: {
    color: "#173F2A",
    fontSize: 27,
    fontWeight: "800",
    marginTop: 10,
  },
  subtitle: {
    color: "#849087",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 24,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E8ECE5",
  },
  cardTitle: {
    color: "#173F2A",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 12,
  },
  transcript: {
    color: "#24352A",
    fontSize: 16,
    lineHeight: 25,
  },
  audioRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginTop: 18,
  },
  audioText: {
    color: "#245C3A",
    fontSize: 13,
    flex: 1,
  },
  note: {
    color: "#849087",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 18,
  },
  button: {
    backgroundColor: "#245C3A",
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: "center",
    marginTop: 28,
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});
