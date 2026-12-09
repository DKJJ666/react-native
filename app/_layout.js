import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { colors } from "../constants/color";

export default function RootLayout(){
    return(
        <>
        <StatusBar style="light" />
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: colors.background
                }
            }}
        />
        </>
    )
}


 