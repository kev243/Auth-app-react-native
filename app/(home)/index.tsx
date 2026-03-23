import Button from "@/components/Button";
import { Show, useClerk, useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Page() {
  const { user } = useUser();
  const { signOut } = useClerk();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome!</Text>
      <Show when="signed-out">
        <Link href="/(auth)/sign-in">
          <Text style={styles.link}>
            Sign in
            <Ionicons name="arrow-forward-outline" size={16} color="black" />
          </Text>
        </Link>
        <Link href="/(auth)/sign-up">
          <Text style={styles.link}>
            Sign up
            <Ionicons name="arrow-forward-outline" size={16} color="black" />
          </Text>
        </Link>
      </Show>
      <Show when="signed-in">
        <Text style={styles.email}>
          🖐️ {user?.emailAddresses[0].emailAddress}
        </Text>
        <Button title="Sign out" onPress={() => signOut()} />
      </Show>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    gap: 16,
  },
  content: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  link: {
    fontSize: 20,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  email: {
    fontSize: 20,
    fontWeight: "semibold",
  },
  button: {
    backgroundColor: "#0a7ea4",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
