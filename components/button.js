import { colors } from "../constants/color.js";
import { Text, StyleSheet, Pressable } from "react-native";

export default function Button({ title, onPress, variant = "primary", fullWidth = false }) {
    const isLink = variant === "link";

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={title}
            style={({ pressed }) => [
                isLink ? styles.link : styles.primary,
                pressed && styles.pressed,
                fullWidth && styles.fullWidth
            ]}
        >
            <Text style={isLink ? styles.linkText : styles.buttonText}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    primary: {
        width: "100%",
        maxWidth: 210,
        minHeight: 44,
        backgroundColor: colors.primary,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginBottom: 10,
    },

    link: {
        width: "100%",
        maxWidth: 210,
        minHeight: 44,
        backgroundColor: colors.secondary,
        borderRadius: 30,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        paddingHorizontal: 16,
        paddingVertical: 10,
        marginBottom: 10,
    },

    buttonText: {
        color: colors.white,
        fontSize: 20,
        fontWeight: "600",
        textAlign: "center",
    },

    linkText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: "500",
        textAlign: "center",
    },

    pressed: {
        opacity: 0.7,
    },
    fullWidth: {
    width: "100%",
    maxWidth: "100%",
},
});