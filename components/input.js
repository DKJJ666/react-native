import { colors} from "../constants/color.js"
import {View, Text, TextInput, StyleSheet} from "react-native"

export default function Input({
    Label,
    ...rest
}) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{Label}</Text>
            <TextInput
                style={styles.input}
                placeholderTextColor={colors.textSecondary}
                accessibilityLabel={Label}
                {...rest}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 8,
        marginBottom: 20,
    },

    label: {
        fontSize: 18,
        fontWeight: "500",
        color: colors.text,
    },

    input: {
        width: "100%",
        height: 48,
        backgroundColor: colors.inputBackground,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: colors.text,
    },
});