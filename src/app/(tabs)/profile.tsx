import { router } from "expo-router";
import { Button, Platform, StyleSheet, Text, View } from "react-native";
import HomeScreen from "../../../example/src/app";

export default function Profile() {
  return (
    <View>  
      <Text>Profile</Text>
      <Button title="Go to Home" onPress={() => router.push("/")} />
      {Platform.OS === "web" ? (
        <HomeScreen />
      ) : (
        <Text>Home screen is only available on web.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  stack: {
    flexDirection: "column",
    gap: 12,
  },
});