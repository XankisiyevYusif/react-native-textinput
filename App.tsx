import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  ImageBackground,
  Text,
  View,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const mesajGoster = () => {
  Alert.alert("Salaam");
};

export default function App() {
  const [text, setText] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Adinizi daxil edin"
        keyboardType="default"
        secureTextEntry

        value={text}
        onChangeText={(text) => setText(text)}
      />
      <Text>Value: {text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 4,
    padding: 7,
    width: 200,
  },
});
