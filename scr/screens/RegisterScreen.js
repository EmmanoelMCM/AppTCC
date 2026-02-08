import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button, Title, Text, Card } from 'react-native-paper';
import { auth } from '../config/firebaseConfig'; // Verifique se o caminho está certo

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);

  const handleRegister = () => {
    if (!email || !password) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    // Sintaxe da Versão 8.9.0
    auth.createUserWithEmailAndPassword(email, password)
      .then(() => {
        Alert.alert("Sucesso", "Conta criada com sucesso!");
        navigation.navigate('Login');
      })
      .catch((error) => {
        Alert.alert("Erro", error.message);
      });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Criar Conta</Title>
          <TextInput label="E-mail" value={email} onChangeText={setEmail} mode="outlined" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
          <TextInput label="Senha" value={password} onChangeText={setPassword} mode="outlined" secureTextEntry={secureText} style={styles.input} right={<TextInput.Icon icon={secureText ? "eye" : "eye-off"} onPress={() => setSecureText(!secureText)} />} />
          <Button mode="contained" onPress={handleRegister} style={styles.button}>Cadastrar</Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  card: { elevation: 4, borderRadius: 12, paddingVertical: 10 },
  title: { textAlign: 'center', marginBottom: 25, fontWeight: 'bold', fontSize: 24, color: '#6200ee' },
  input: { marginBottom: 15 },
  button: { borderRadius: 8, marginTop: 10 }
});