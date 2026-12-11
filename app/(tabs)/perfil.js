import { View, Text, StyleSheet, Image, Alert, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "../../constants/color.js";
import { Ionicons } from "@expo/vector-icons";
import Button from "../../components/button.js";

export default function PerfilScreen() {
  const router = useRouter();

  const opcoes = [
    { id: "1", titulo: "Perfil", icone: "person-outline" },
    { id: "2", titulo: "Favoritos", icone: "heart-outline" },
    { id: "3", titulo: "Método de pagamento", icone: "wallet-outline" },
    { id: "4", titulo: "Política de privacidade", icone: "lock-closed-outline" },
    { id: "5", titulo: "Configurações", icone: "settings-outline" },
    { id: "6", titulo: "Ajuda", icone: "help-outline" },
  ];

  function handleLogout() {
    Alert.alert("Sair", "Você tem certeza que deseja sair?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Sair",
        onPress: () => router.replace("/welcome"),
      },
    ]);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Meu Perfil</Text>

      <View style={styles.profile}>
        <View style={styles.avatarContainer}>
          <Image
            source={require("../../assets/images/perfil.png")}
            style={styles.avatar}
            accessible={true}
            accessibilityLabel="Foto de perfil de John Doe"
          />

          <View style={styles.editIcon}>
            <Ionicons
              name="pencil-outline"
              size={16}
              color={colors.white}
            />
          </View>
        </View>

        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>johndoe@example.com</Text>
      </View>

      <FlatList
        data={opcoes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.option}>
            <View style={styles.iconContainer}>
              <Ionicons
                name={item.icone}
                size={26}
                color={colors.primary}
              />
            </View>

            <Text style={styles.optionText}>{item.titulo}</Text>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.secondary}
            />
          </View>
        )}
        ItemSeparatorComponent={() => (
          <View style={{ height: 12 }} />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.logout}>
        <Button
          title="Sair"
          onPress={handleLogout}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    paddingTop: 56,
  },

  title: {
    color: colors.primary,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },

  profile: {
    alignItems: "center",
    marginBottom: 24,
    gap: 10,
  },

  avatarContainer: {
    width: 115,
    height: 115,
    position: "relative",
  },

  avatar: {
    width: 115,
    height: 115,
    borderRadius: 57.5,
  },

  editIcon: {
    position: "absolute",
    right: 0,
    bottom: 4,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "bold",
  },

  email: {
    color: colors.textSecondary,
    fontSize: 14,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    minHeight: 44,
  },

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondary,
    justifyContent: "center",
    alignItems: "center",
  },

  optionText: {
    flex: 1,
    color: colors.text,
    fontSize: 17,
    fontWeight: "500",
  },

  logout: {
    width: "100%",
    paddingTop: 16,
  },
});