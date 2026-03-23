import AuthFields from "@/components/AuthFields";
import Button from "@/components/Button";
import Header from "@/components/Header";
import { AuthData, AuthShema } from "@/zod/zod";
import { useSignIn } from "@clerk/expo";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Image, StyleSheet, Text, View } from "react-native";

export default function SignIn() {
  const { signIn, fetchStatus } = useSignIn();
  const router = useRouter();
  const [apiError, setApiError] = useState<string | null>(null);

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
    const { error } = await signIn.password({
      emailAddress: data.emailAddress,
      password: data.password,
    });
    if (error) {
      console.error("Sign-in error:", error);
      setApiError(error.message);
      return;
    }
    if (signIn.status === "complete") {
      await signIn.finalize();
      router.push("/");
    } else {
      //TODO:Mieux gérer ici que le status n'est pas "complete" après la vérification du code avec un monotoring du status ou autre pour éviter
      // d'avoir à faire du debug dans la console
      console.log("status:", signIn.status);
      console.error("Sign-in attempt not complete:", signIn);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Header
          title="Sign in"
          subtitle="Don't have an account?"
          linkText="Sign up"
          onLinkPress={() => router.push("/(auth)/sign-up")}
        />
        <View style={styles.form}>
          <AuthFields<AuthData> control={control} errors={formErrors} />

          {apiError && <Text style={styles.debug}>{apiError}</Text>}

          <Button
            title="Sign In"
            onPress={handleSubmit(onSubmit)}
            disabled={fetchStatus === "fetching"}
          />
        </View>

        <Image
          source={require("../../assets/images/Standing.png")}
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
