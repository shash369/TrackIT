import { Text, View, StyleSheet } from "react-native";
export default function Index() {
  return (
    <View style={styles.container}>
      <Text className="text-2xl font-bold bg-red-300">Hello, World from me</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
