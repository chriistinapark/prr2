import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Alert, View } from "react-native";
import { Header, Footer, UserCard } from "./src/components";
import { user } from "./src/data";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.page}>
        <Header title="Профиль пользователя" />
        <UserCard
        user={user}
        onPress={() => Alert.alert("Связаться")}
        />
        <Footer />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  page: {
    flex: 1,
    justifyContent: "space-between",
  },
});