import { colors } from "../../constants/color.js";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function InicioScreen() {
  const cursos = [
    {
      id: "1",
      titulo: "React Native",
      aulas: 12,
      icone: "phone-portrait-outline",
    },
    { id: "2", titulo: "JavaScript", aulas: 20, icone: "logo-javascript" },
    { id: "3", titulo: "Banco de Dados", aulas: 15, icone: "server-outline" },
    { id: "4", titulo: "Git e GitHub", aulas: 8, icone: "git-branch-outline" },
    {
      id: "5",
      titulo: "UX e Acessibilidade",
      aulas: 10,
      icone: "accessibility-outline",
    },
  ];
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Seus cursos</Text>
      <FlatList
         data={cursos}
         keyExtractor={(item) => item.id}
         renderItem={({ item }) => (
           <View style={styles.card}>
             <Ionicons name={item.icone} size={28} color={colors.primary} />
             <View>
               <Text style={styles.cardTitle}>{item.titulo}</Text>
               <Text style={styles.cardText}>{item.aulas} aulas</Text>
             </View>
           </View>
         )}
         ItemSeparatorComponent={ () => <View style={{ height: 12 }} /> }
         contentContainerStyle={{ paddingBottom: 24 }}
      />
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
  title: { color: colors.text, fontSize: 30, fontWeight: 'bold' },
  subtitle: { color: colors.textSecondary, fontSize: 16, marginTop: 4, marginBottom: 20 },
  card: {
    flexDirection: 'row', // ícone e textos lado a lado
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16,
  },
  cardTitle: { color: colors.text, fontSize: 17, fontWeight: 'bold' },
  cardText: { color: colors.textSecondary, fontSize: 14, marginTop: 2 },
});
 