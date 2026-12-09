import Input from "../components/input.js";
import Button from "../components/button.js";
import { colors } from "../constants/color.js";
import { View, Text, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import ScreenContainer from "../components/ScreenContainer.js";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();



  return (
    <ScreenContainer centered={true} style={styles.container}>
      <Text style={styles.title}>Entrar</Text>
      <View style={styles.card}>
        <Input
          Label="E-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        ></Input>

        <Input
          Label="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        ></Input>

        <Button title="Entrar" onPress={() => {router.replace("/home")}} />
      </View>
      <Button title="Criar uma conta" onPress={() => {router.replace("/cadastro")}} variant="link" />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
    screen: {
        width: "100%",
        maxWidth: 420,
        alignSelf: "center",
        paddingHorizontal: 16,
        paddingTop: 20,
        gap: 12,
    },

    title: {
        fontSize: 26,
        fontWeight: "600",
        color: colors.primary,
        textAlign: "center",
        marginBottom: 40,
    },

    actions: {
        width: "100%",
        alignItems: "center",
        gap: 12,
        marginTop: 24,
    },
});