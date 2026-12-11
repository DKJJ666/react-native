import { View, Text, StyleSheet, Image, Alert } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "../../constants/color.js";
import { Ionicons } from "@expo/vector-icons";
import Button from "../../components/button.js";

export default function PerfilScreen() {
  const router = useRouter();
  function handleLogout() {
    Alert.alert("Sair", "Você tem certeza que deseja sair?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Sair",
        onPress: () => {
          router.replace("/welcome");
        },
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
            <Ionicons name="pencil-outline" size={16} color={colors.white} />
          </View>
        </View>

        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>johndoe@example.com</Text>
      </View>

      <View style={styles.menu}>
        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons name="person-outline" size={26} color={colors.primary} />
          </View>

          <Text style={styles.optionText}>Perfil</Text>

          <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
        </View>

        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons name="heart-outline" size={26} color={colors.primary} />
          </View>

          <Text style={styles.optionText}>Favoritos</Text>

          <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
        </View>

        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons name="wallet-outline" size={26} color={colors.primary} />
          </View>

          <Text style={styles.optionText}>Método de pagamento</Text>

          <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
        </View>

        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={26}
              color={colors.primary}
            />
          </View>

          <Text style={styles.optionText}>Política de privacidade</Text>

          <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
        </View>

        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="settings-outline"
              size={26}
              color={colors.primary}
            />
          </View>

          <Text style={styles.optionText}>Configurações</Text>

          <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
        </View>

        <View style={styles.option}>
          <View style={styles.iconContainer}>
            <Ionicons name="help-outline" size={26} color={colors.primary} />
          </View>

          <Text style={styles.optionText}>Ajuda</Text>

          <Ionicons name="chevron-forward" size={20} color={colors.secondary} />
        </View>
        <View style={styles.logout}>
          <Button title="Sair" onPress={handleLogout} fullWidth />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.primary,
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
    fontWeight: "700",
  },

  menu: {
    width: "100%",
    gap: 12,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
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
    fontSize: 17,
    fontWeight: "500",
    color: colors.text,
  },
  logout: {
    width: "100%",
    marginTop: 200,
    paddingTop: 16,
  },
});
