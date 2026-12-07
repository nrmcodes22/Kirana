import { router } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const COLORS = {
  background: "#F6F7F2",
  green: "#245C3A",
  darkGreen: "#173F2A",
  lightGreen: "#E5F0E7",
  white: "#FFFFFF",
  text: "#24352A",
  muted: "#849087",
  border: "#E8ECE5",
  orange: "#FFF0DD",
  red: "#FCE8E5",
  blue: "#E9EFFB",
};

export default function HomeScreen() {
  const sections = [
    {
      title: "Your Inventory",
      subtitle: "Manage all your shop products",
      icon: "cube-outline",
      color: COLORS.lightGreen,
      iconColor: COLORS.green,
    },
    {
      title: "Bills Generated",
      subtitle: "View your purchase and sales bills",
      icon: "receipt-outline",
      color: COLORS.blue,
      iconColor: "#4568A8",
    },
    {
      title: "Restock Items",
      subtitle: "Products running low on stock",
      icon: "alert-circle-outline",
      color: COLORS.orange,
      iconColor: "#C17A2E",
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>WELCOME BACK</Text>
            <Text style={styles.storeName}>Jagannath Stores</Text>
            <Text style={styles.headerSubtitle}>
              Your shop, all in one place.
            </Text>
          </View>

          <View style={styles.storeIcon}>
            <Ionicons name="storefront-outline" size={29} color="white" />
          </View>
        </View>

        {/* Main recording card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>QUICK ACTIONS</Text>

          <Text style={styles.heroTitle}>
            Manage your shop
          </Text>

          <Text style={styles.heroSubtitle}>
            Choose a sale or purchase to add to your shop records.
          </Text>

          <View style={styles.actionRow}>
            {(["SALE", "PURCHASE"] as const).map((type) => (
              <Pressable
                key={type}
                style={({ pressed }) => [styles.transactionButton, pressed && styles.pressed]}
                onPress={() => router.push({ pathname: "/record", params: { type } })}
              >
                <Ionicons
                  name={type === "SALE" ? "cart-outline" : "cube-outline"}
                  size={22}
                  color={COLORS.white}
                />
                <Text style={styles.transactionButtonText}>
                  {type === "SALE" ? "Sales" : "Purchase"}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Overview */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Your Shop</Text>
            <Text style={styles.sectionSubtitle}>
              Everything you need to manage
            </Text>
          </View>

          <Ionicons name="grid-outline" size={22} color={COLORS.green} />
        </View>

        {/* Dashboard cards */}
        {sections.map((item, index) => (
          <Pressable
            key={item.title}
            style={({ pressed }) => [
              styles.menuCard,
              pressed && styles.pressed,
            ]}
            onPress={() => {
              if (item.title === "Your Inventory") {
                router.push("/inventory");
              } else if (item.title === "Bills Generated") {
                router.push("/bills");
              } else if (item.title === "Restock Items") {
                router.push("/restock");
              }
            }}
          >
            <View
              style={[
                styles.menuIcon,
                { backgroundColor: item.color },
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={27}
                color={item.iconColor}
              />
            </View>

            <View style={styles.menuText}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={21}
              color="#A0AAA0"
            />
          </Pressable>
        ))}

        {/* Bottom note */}
        <View style={styles.footer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={17}
            color={COLORS.green}
          />
          <Text style={styles.footerText}>
            Your shop records stay organised.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingBottom: 35,
  },

  header: {
    backgroundColor: COLORS.darkGreen,
    paddingTop: 62,
    paddingHorizontal: 24,
    paddingBottom: 85,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  welcome: {
    color: "#B9D2BE",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
  },

  storeName: {
    color: COLORS.white,
    fontSize: 29,
    fontWeight: "800",
    marginTop: 9,
  },

  headerSubtitle: {
    color: "#D0DED2",
    fontSize: 14,
    marginTop: 7,
  },

  storeIcon: {
    width: 55,
    height: 55,
    borderRadius: 18,
    backgroundColor: "#356B49",
    justifyContent: "center",
    alignItems: "center",
  },

  heroCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: -55,
    borderRadius: 25,
    padding: 21,
    elevation: 5,
    shadowColor: "#183F2B",
    shadowOpacity: 0.09,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
  },

  heroLabel: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },

  heroTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
    marginTop: 9,
  },

  heroSubtitle: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    marginBottom: 20,
  },

  actionRow: {
    flexDirection: "row",
    gap: 12,
  },
  transactionButton: {
    flex: 1,
    backgroundColor: COLORS.green,
    borderRadius: 16,
    paddingVertical: 17,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  transactionButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },

  sectionHeader: {
    marginHorizontal: 23,
    marginTop: 30,
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 4,
  },

  menuCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 19,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  menuIcon: {
    height: 54,
    width: 54,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },

  menuText: {
    flex: 1,
    marginLeft: 15,
  },

  menuTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700",
  },

  menuSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },

  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.985 }],
  },

  footer: {
    marginTop: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },

  footerText: {
    color: COLORS.muted,
    fontSize: 12,
  },
});




