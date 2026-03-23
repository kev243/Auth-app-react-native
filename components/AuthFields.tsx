import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { StyleSheet, Text, TextInput } from "react-native";

type Props<T extends FieldValues> = {
  control: Control<T>;
  errors: {
    emailAddress?: { message?: string };
    password?: { message?: string };
    [key: string]: any;
  };
};

export default function AuthFields<T extends FieldValues>({
  control,
  errors,
}: Props<T>) {
  return (
    <>
      <Text style={styles.label}>Email</Text>
      <Controller
        control={control}
        name={"emailAddress" as Path<T>}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="exemple@mail.com"
            placeholderTextColor="#C0C0C0"
            value={value}
            onChangeText={onChange}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        )}
      />
      {errors.emailAddress && (
        <Text style={styles.debug}>{errors.emailAddress.message}</Text>
      )}
      <Text style={styles.label}>Password</Text>
      <Controller
        control={control}
        name={"password" as Path<T>}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#C0C0C0"
            value={value}
            onChangeText={onChange}
            secureTextEntry
          />
        )}
      />
      {errors.password && (
        <Text style={styles.debug}>{errors.password.message}</Text>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#161616",
  },
  input: {
    width: "100%",
    height: 56,
    backgroundColor: "#F7F7F7",
    borderRadius: 30,
    padding: 12,
  },
  debug: {
    fontSize: 14,
    color: "#FF0000",
    marginTop: 3,
  },
});
