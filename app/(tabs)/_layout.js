import { Tabs } from "expo-router";
import { colors } from "../../constants/color.js"
import { Ionicons } from "@expo/vector-icons";

export default function Layout(){
    return(
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarStyle: {
                    backgroundColor: colors.cardBackground,
                    borderTopColor: colors.inputBackground,
                },
            }}
        >
            <Tabs.Screen
                name="inicio"
                options={{
                    title: "Início",
                    tabBarIcon: ({ color, size, focused }) =>(
                         <Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />
                    )
                }}
            />
            <Tabs.Screen
                name="perfil"
                options={{
                    title: "Perfil",
                    tabBarIcon: ({ color, size, focused }) =>(
                         <Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />
                    )
                }}
            />
        </Tabs>
        
    )
}