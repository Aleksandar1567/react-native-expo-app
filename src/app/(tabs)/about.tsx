import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://reactnative.dev/img/tiny_logo.png",
        }}
        style={{ width: 256, height: 256 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  helloWorldTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "red",
    
  }
});
