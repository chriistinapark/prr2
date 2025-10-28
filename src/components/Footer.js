import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>© {new Date().getFullYear()} Пак Кристина ТКБО-01-23</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#ffffff",
    marginTop: "auto",
  },
  text: { color: "#6b7280" },
});