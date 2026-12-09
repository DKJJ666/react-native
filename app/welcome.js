import { View, Text, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

import Button from "../components/button";
import ScreenContainer from "../components/ScreenContainer";

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ScreenContainer
    centered
    style={styles.container}
    contentStyle={styles.content}
>
      <View style={styles.screen}>
        <Image
          source={require("../assets/images/logo-blue.png")}
          style={styles.logo}
          accessibilityLabel="Logo da Lumio"
        />

        <Text style={styles.title}>Bem-vindo(a)!</Text>

        <Text style={styles.subtitle}>
          Crie sua conta ou entre para acessar o app.
        </Text>

        <Button title="Log In" onPress={() => router.push("/login")} />

        <Button
          title="Sign Up"
          variant="link"
          onPress={() => router.push("/cadastro")}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    width: "100%",
    maxWidth: 420,
    minHeight: 650,
    alignSelf: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: 150,
    paddingBottom: 40,
    gap: 12,
  },

  logo: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    marginBottom: 8,
  },

  title: {
    fontSize: 42,
    fontWeight: "200",
    color: "#2260FF",
    textAlign: "center",
    lineHeight: 42,
  },

  subtitle: {
    width: "85%",
    maxWidth: 250,
    fontSize: 12,
    fontWeight: "300",
    color: "#333333",
    textAlign: "center",
    marginTop: 80,
    marginBottom: 16,
    lineHeight: 15,
  },
  container: {
    backgroundColor: "#FFFFFF",
},

content: {
    padding: 0,
    paddingTop: 0,
    paddingBottom: 0,
},
});
