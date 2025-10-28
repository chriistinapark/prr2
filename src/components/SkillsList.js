import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function SkillsList({ skills = [] }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Навыки</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {skills.map((s, idx) => (
          <View key={idx} style={styles.chip}>
            <Text style={styles.chipText}>{s}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 16 },
  heading: { fontWeight: "700", marginBottom: 8 },
  row: { gap: 8, paddingRight: 20 },
  chip: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "#fafafa",
  },
  chipText: { fontWeight: "600" },
});