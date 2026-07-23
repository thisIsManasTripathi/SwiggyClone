import React from "react";
import {
    Pressable,
    Text,
    StyleSheet,
} from "react-native";

export default function StatusChip({
    title,
    selected,
    onPress,
}) {
    return (
        <Pressable
            style={[
                styles.chip,
                selected && styles.selectedChip,
            ]}
            onPress={onPress}
        >
            <Text
                style={[
                    styles.text,
                    selected && styles.selectedText,
                ]}
            >
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({

    chip: {
        paddingHorizontal: 18,
        paddingVertical: 10,

        borderRadius: 20,

        backgroundColor: "#FFFFFF",

        borderWidth: 1,
        borderColor: "#E0E0E0",

        marginRight: 10,
    },

    selectedChip: {
        backgroundColor: "#FC8019",
        borderColor: "#FC8019",
    },

    text: {
        fontSize: 14,
        fontWeight: "600",
        color: "#555",
    },

    selectedText: {
        color: "#FFFFFF",
    },

});