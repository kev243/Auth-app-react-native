import AuthFields from "@/components/AuthFields";
import Button from "@/components/Button";
import Header from "@/components/Header";
import { AuthData, AuthShema } from "@/zod/zod";
import { useAuth, useSignUp } from "@clerk/expo";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Image, StyleSheet, Text, View } from "react-native";
import Modal from "../modal";

export default function SignUp() {
  const { signUp, fetchStatus } = useSignUp();
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);
  const { isSignedIn } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors: formErrors },
  } = useForm<AuthData>({
    resolver: zodResolver(AuthShema),
    defaultValues: {
      emailAddress: "",
      password: "",
    },
  });

  const onSubmit = async (data: AuthData) => {
    setApiError(null);
    const { error } = await signUp.password({
      emailAddress: data.emailAddress,
      password: data.password,
    });
    if (error) {
      const message =
        (error as any)?.errors?.[0]?.longMessage ||
        (error as any)?.errors?.[0]?.message ||
        "Une erreur est survenue";

      setApiError(message);
      return;
    }
    if (!error) await signUp.verifications.sendEmailCode();
  };

  if (signUp.status === "complete" || isSignedIn) {
    return;
  }

  if (
    signUp.status === "missing_requirements" &&
    signUp.unverifiedFields.includes("email_address") &&
    signUp.missingFields.length === 0
  ) {
    return <Modal />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Header
          title="Sign up"
          subtitle="Already have an account?"
          linkText="Sign in"
          onLinkPress={() => router.push("/(auth)/sign-in")}
        />
        <View style={styles.form}>
          <AuthFields<AuthData> control={control} errors={formErrors} />
          {apiError && <Text style={styles.debug}>{apiError}</Text>}

          <Button
            title="Sign Up"
            onPress={handleSubmit(onSubmit)}
            disabled={fetchStatus === "fetching"}
          />
        </View>

        <Image
          source={require("../../assets/images/Floor.png")}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: 16,
    gap: 12,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginTop: 20,
  },

  debug: {
    fontSize: 14,
    color: "#FF0000",
    marginTop: 3,
  },

  illustration: {
    width: 220,
    height: 220,
    marginTop: 30,
    justifyContent: "center",
    alignSelf: "center",
  },
});
