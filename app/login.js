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

    function handleLogin() {
        if (!email.trim() || !password.trim()) {
            Alert.alert("Erro", "Por favor, preencha todos os campos.");
            return;
        }

        router.replace("/inicio");
    }

    return (
        <ScreenContainer centered style={styles.container}>
            <View style={styles.screen}>

                <Text style={styles.title}>Entrar</Text>

                <View style={styles.card}>
                    <Input
                        Label="E-mail"
                        placeholder="Digite seu e-mail"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Input
                        Label="Senha"
                        placeholder="Digite sua senha"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>

                <View style={styles.actions}>
                    <Button
                        title="Entrar"
                        onPress={handleLogin}
                    />

                    <Button
                        title="Criar uma conta"
                        onPress={() => router.push("/cadastro")}
                        variant="link"
                    />
                </View>

            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.background,
    },

    screen: {
        width: "100%",
        maxWidth: 420,
        alignSelf: "center",
        paddingHorizontal: 16,
    },

    title: {
        fontSize: 32,
        fontWeight: "600",
        color: colors.primary,
        textAlign: "center",
        marginBottom: 48,
    },

    card: {
        width: "100%",
        gap: 16,
    },

    actions: {
        width: "100%",
        alignItems: "center",
        gap: 12,
        marginTop: 32,
    },
});