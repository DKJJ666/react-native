import { useEffect } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
<Image
          source={require("../assets/images/logo-white.png")}
          style={styles.logo}
          accessibilityLabel="Logo do skin first"
        />

      <Text style={styles.title}>Life{"\n"}First</Text>
      <Text style={styles.subtitle}>Dermatology Center</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2260FF",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    marginBottom: 45,
  },
  title: {
    fontSize: 48,
    fontWeight: "200",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 46,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
    marginTop: 8,
  },
});