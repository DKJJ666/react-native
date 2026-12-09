import {
    ScrollView,
    KeyboardAvoidingView,
    StyleSheet,
    Platform
} from "react-native";

import { colors } from "../constants/color";

export default function ScreenContainer({
    children,
    centered,
    style,
    contentStyle
}) {
    return (
        <KeyboardAvoidingView
            style={[styles.screen, style]}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView
                contentContainerStyle={[
                    styles.content,
                    centered && styles.centered,
                    contentStyle
                ]}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {children}
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 56,
        paddingBottom: 40,
    },
    centered: {
        justifyContent: "center",
    },
});