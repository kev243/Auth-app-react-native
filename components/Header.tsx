import { Pressable, StyleSheet, Text, View } from "react-native";

type HeaderProps = {
  title: string;
  subtitle: string;
  linkText: string;
  onLinkPress: () => void;
};
export default function Header({
  title,
  subtitle,
  linkText,
  onLinkPress,
}: HeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.subtitleContainer}>
        <Text>{subtitle} </Text>
        <Pressable onPress={onLinkPress}>
          <Text style={styles.signInText}>{linkText}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  signInText: {
    fontWeight: "bold",
  },
  subtitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    fontSize: 16,
  },
});
