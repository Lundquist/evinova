import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    authorNames: {
        fontSize: 12,
        fontWeight: '400',
    },
    authorsContainer: {
        display: "flex", 
        flexDirection: "row", 
        gap: 4,
        flexWrap: "wrap"
    },
    bookRow: {
        display: "flex",
        flexDirection: "column",
        paddingVertical: 12,
        paddingHorizontal: 4,
        gap: 4
    },
    bookTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    feedbackContainer: {
        padding: 16
    },
    searchContainer: {
        paddingHorizontal: 4,
        borderTopWidth: 1,
        borderBottomWidth: 1,

    },
    searchInput: {
        borderRadius: 4,
        paddingVertical: 12,
    },
    separator: {
        height: 1,
        backgroundColor: "#D3D3D3"
    }
});