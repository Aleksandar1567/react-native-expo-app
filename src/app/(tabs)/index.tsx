import { useRouter } from "expo-router";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.helloWorldTitle}>Hello world.</Text>
      <TextInput
        placeholder="Enter text here..."
        style={styles.textInput}
      />
      <ActivityIndicator size="large" color="#0000ff" />  
      {/* <Link href="/about"> Go to About</Link> */}
      {/* <Button title="Go to About" onPress={() => router.push("/about")} /> */}
      {/* <Button onPress={() => router.push("/about")}>
        <Text>Go to About</Text>
      </Button> */}
      <Pressable onPress={() => router.push("/about")}>
        <Text>Go to About</Text>
      </Pressable>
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
    
  },
  textInput: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    margin: 10,
    padding: 10,
  },
});
