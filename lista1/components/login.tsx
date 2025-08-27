import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const userSubmit = () => {
    console.log("nome de usuario: " + username + "\n senha: " + password);
  };
  return (
    <View>
      <Text>faça o login</Text>
      <TextInput
        style={styles.input}
        onChangeText={setUsername}
        value={username}
        placeholder="username"
      />
      <TextInput
        style={styles.input}
        onChangeText={setPassword}
        value={password}
        placeholder="password"
        secureTextEntry
      />
      <Button title="imprimir" onPress={userSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderColor: "#1C1C1C",
    backgroundColor: "#A9A9A9",
    alignItems: "center",
    justifyContent: "center",
  },
});
