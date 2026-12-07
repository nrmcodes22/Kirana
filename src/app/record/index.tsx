import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  primary: "#174C38",
  primaryLight: "#E5F0E9",
  background: "#F7F8F3",
  white: "#FFFFFF",
  text: "#1D2923",
  muted: "#7A857E",
  border: "#E2E8E3",
  accent: "#D9A441",
};

type BillType = "SALE" | "PURCHASE";
type InputMode = "VOICE" | "PHOTO";

export default function RecordBillScreen() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const billType: BillType = type === "PURCHASE" ? "PURCHASE" : "SALE";

  const handleContinue = (inputMode: InputMode) => {
    router.push({
      pathname: inputMode === "VOICE" ? "/record/voice" : "/record/camera",
      params: { type: billType, language: "Hindi" },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={23} color={COLORS.text} />
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.title}>{billType === "SALE" ? "Sales" : "Purchase"}</Text>
            <Text style={styles.subtitle}>
              Choose how you want to add it
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Choose an option</Text>

        <Pressable style={styles.methodCard} onPress={() => handleContinue("VOICE")}>
          <View style={styles.methodIcon}>
            <Ionicons name="mic-outline" size={27} color={COLORS.primary} />
          </View>

          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>Voice</Text>
            <Text style={styles.methodDescription}>
              Speak the items and their quantities
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={22} color={COLORS.primary} />
        </Pressable>

        <Pressable style={styles.methodCard} onPress={() => handleContinue("PHOTO")}>
          <View style={styles.methodIcon}>
            <Ionicons
              name="camera-outline"
              size={27}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>Camera</Text>
            <Text style={styles.methodDescription}>
              Scan a purchase or sales bill
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={22} color={COLORS.primary} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.muted,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 14,
    marginTop: 10,
  },
  optionRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 22,
  },
  typeCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    minHeight: 155,
    position: "relative",
  },
  selectedCard: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  selectedIcon: {
    backgroundColor: COLORS.primary,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
  },
  selectedText: {
    color: COLORS.primary,
  },
  cardDescription: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
    lineHeight: 17,
  },
  checkIcon: {
    position: "absolute",
    right: 12,
    top: 12,
  },
  languageRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 22,
  },
  languageButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 15,
  },
  selectedLanguage: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  languageText: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
  selectedLanguageText: {
    color: COLORS.primary,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  selectedMethod: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },
  methodDescription: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 4,
  },
  continueButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 18,
    marginTop: 22,
  },
  continueText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.85,
  },
  footerText: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 18,
    marginTop: 15,
    paddingHorizontal: 12,
  },
});

