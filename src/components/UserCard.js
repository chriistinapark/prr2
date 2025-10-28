import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import SkillsList from "./SkillsList";

export default function UserCard({ user, onPress }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: user.avatar }} style={styles.avatar} />
      <View style={styles.texts}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.meta}>{user.title} · {user.location}</Text>
        <Text style={styles.bio}>{user.bio}</Text>
      </View>
      <SkillsList skills={user.skills} />
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Подписаться</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 20,
    padding: 20,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignSelf: "center",
    marginBottom: 12,
  },
  texts: { alignItems: "center" },
  name: { fontSize: 20, fontWeight: "800" },
  meta: { marginTop: 4, color: "#6b7280", fontWeight: "500" },
  bio: { marginTop: 8, textAlign: "center", color: "#374151" },
  button: {
    marginTop: 16,
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#007AFF",
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "700" },
});