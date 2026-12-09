import { View, StyleSheet, Text, Alert } from "react-native";
import Button from "../components/button.js";
import Input from "../components/input.js";
import { colors } from "../constants/color.js";
import { useState } from "react";
import { useRouter } from "expo-router";
import ScreenContainer from "../components/ScreenContainer.js";


export default function CadastroScreen() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const router = useRouter();

  function handleCadastro(){
    if(!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      Alert.alert("Todos os campos são obrigatórios");
      return;
    }

    if(senha.length < 6) {
      Alert.alert("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    if(senha !== confirmarSenha) {
      Alert.alert("As senhas não conferem");
      return;
    }

    Alert.alert(`Cadastro realizado com sucesso! Bem-vindo(a)! ${nome} agora faça o login`);
    router.replace("/login");
  }



  return (
    <ScreenContainer centered={true} style={styles.container}>
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.subtitle}>Preencha seus dados</Text>

        <View style={styles.card}>
            <Input Label='Nome Completo'
                   value={nome}
                   onChangeText={setNome}
                   placeholder="Digite seu nome"
                   autoCompleteType="name"
            />

            <Input Label='E-mail'
                   value={email}
                   onChangeText={setEmail}
                   placeholder="exemplo@exem.com"
                   keyboardType="email-address"
                   autoCapitalize="none"
                   autoCompleteType="email"
            />

            <Input Label='Senha'
                   value={senha}
                   onChangeText={setSenha}
                   placeholder="Minimo de 6 caracteres"
                   secureTextEntry
            />
            <Input Label='Confirmar Senha'
                   value={confirmarSenha}
                   onChangeText={setConfirmarSenha}
                   placeholder="Digite a senha novamente"
                   secureTextEntry
            />

            <Button title="Cadastrar" onPress={handleCadastro} />
        </View>

        <Button title='Ja tem uma conta? Entrar' onPress={() => router.replace("/login")} variant="link" />
</ScreenContainer>
  );
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: "#FFFFFF",
    },

    screen: {
        flex: 1,
        width: "100%",
        maxWidth: 420,
        alignSelf: "center",
        paddingHorizontal: 24,
    },

    title: {
        fontSize: 24,
        fontWeight: "600",
        color: "#2260FF",
        textAlign: "center",
        marginBottom: 28,
    },

    welcome: {
        fontSize: 24,
        fontWeight: "600",
        color: "#2260FF",
        marginBottom: 8,
    },

    subtitle: {
        fontSize: 14,
        color: "#333333",
        lineHeight: 19,
        marginBottom: 24,
    },

    form: {
        width: "100%",
        gap: 16,
    },

    actions: {
        width: "100%",
        alignItems: "center",
        gap: 16,
        marginTop: 24,
        marginBottom: 20,
    },

    link: {
        fontSize: 14,
        color: "#2260FF",
        textAlign: "center",
    },
});