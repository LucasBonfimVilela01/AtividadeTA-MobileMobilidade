import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";



export default function Page() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function buttonAction() {
  // Lógica para lidar com o clique do botão
  console.log("Botão clicado!");

  if (email != "" && password != "") {
    Alert.alert("Login", `Email: ${email}\nSenha: ${password}`);
  } else {
    Alert.alert("Erro", "Preencha todos os campos!");
  }
}

  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>Login</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity style={styles.button} onPress={buttonAction}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  main: {
    justifyContent: "center",
    width: "100%",
    maxWidth: 960,
    maxHeight: 540,
    marginHorizontal: "auto",
    backgroundColor: "#93d2d4",
    padding: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
  input: {
    height: 40,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  button: {
    marginTop: 10,
    width: '50%',
    marginHorizontal: 'auto',
    backgroundColor: '#007BFF',
    padding: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
