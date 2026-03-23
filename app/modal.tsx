import Button from "@/components/Button";
import { useSignUp } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Modal() {
  const [code, setCode] = useState("");
  const { signUp, fetchStatus } = useSignUp();
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

  const handleVerify = async () => {
    setApiError(null);
    const { error } = await signUp.verifications.verifyEmailCode({ code });

    if (error) {
      const firstError = (error as any)?.errors?.[0];
      if (firstError?.code === "verification_expired") {
        setApiError(
          firstError.longMessage ||
            firstError.message ||
            "Your code has expired. Please request a new one.",
        );
        return;
      }
      setApiError(
        firstError?.longMessage ||
          firstError?.message ||
          "An error occurred during verification. Please try again.",
      );
      return;
    }
    if (signUp.status === "complete") {
      await signUp.finalize();
      router.push("/");
    } else {
      //TODO:Mieux gérer ici que le status n'est pas "complete" après la vérification du code avec un monotoring du status ou autre pour éviter
      // d'avoir à faire du debug dans la console
      console.log("status:", signUp.status);
      console.error("Sign-up attempt not complete:", signUp);
    }
  };

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <View style={styles.header_top}>
          <Text style={styles.title}>Verify your account</Text>
          <Pressable onPress={() => router.back()}>
            <Ionicons name="close-outline" size={24} color="black" />
          </Pressable>
        </View>
        <Text style={styles.subtitle}>
          We emailed you the six-digit code to verify your email address.
        </Text>
      </View>
      <View style={styles.content}>
        <TextInput
          style={styles.input}
          value={code}
          placeholder="Enter your verification code"
          placeholderTextColor="#666666"
          onChangeText={(text) => {
            // N'accepte que des chiffres et limite à 6 caractères
            const numeric = text.replace(/[^0-9]/g, "").slice(0, 6);
            setCode(numeric);
          }}
          keyboardType="number-pad"
          maxLength={6}
        />

        {apiError && <Text style={styles.debug}>{apiError}</Text>}

        <Button
          title="Verify"
          onPress={handleVerify}
          disabled={fetchStatus === "fetching"}
        />

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => signUp.verifications.sendEmailCode()}
          disabled={fetchStatus === "fetching"}
        >
          <Text style={styles.secondaryButtonText}>I need a new code</Text>
        </Pressable>
      </View>

      <Image
        source={require("../assets/images/Chair.png")}
        style={styles.illustration}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    padding: 16,
  },

  header_top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  content: {
    padding: 16,
    gap: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "#666666",
    marginTop: 5,
    width: "80%",
  },
  input: {
    width: "100%",
    height: 56,
    borderRadius: 28,
    borderColor: "gray",
    borderWidth: 1,
    marginTop: 10,
    paddingHorizontal: 10,
  },

  debug: {
    fontSize: 14,
    color: "#FF0000",
    marginTop: 3,
  },
  secondaryButtonText: {
    color: "#2a1659",
    fontWeight: "600",
  },
  secondaryButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.6,
  },

  illustration: {
    width: 220,
    height: 220,
    marginTop: 30,
    justifyContent: "center",
    alignSelf: "center",
  },
});
