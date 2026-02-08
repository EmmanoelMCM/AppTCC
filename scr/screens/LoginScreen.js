import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity, Alert } from 'react-native';
import { TextInput, Button, Title, Text, Checkbox, Card } from 'react-native-paper';
import { auth } from '../config/firebaseConfig'; // Verifique se o caminho está corret

export default function LoguinScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [loading, setLoading] = useState(false); // Para mostrar que está processando

  // Função para lidar com o login no Firebase
  const handleLogin = () => {
  if (email === '' || password === '') {
    Alert.alert('Erro', 'Preencha todos os campos');
    return;
  }

  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      // Login com sucesso! Redireciona para a Home
      navigation.replace('Home'); 
    })
    .catch((error) => {
      // Tratamento de erros comuns
      let message = "Erro ao entrar.";
      if (error.code === 'auth/user-not-found') message = "Usuário não encontrado.";
      if (error.code === 'auth/wrong-password') message = "Senha incorreta.";
      
      Alert.alert('Erro', message);
      console.error(error.message);
    });
};

// ... No seu botão de Login
<Button mode="contained" onPress={handleLogin} style={styles.button}>
  Entrar
</Button>

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Login</Title>
          
          <TextInput
            label="E-mail"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email" />}
          />

          <TextInput
            label="Senha"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry={secureText}
            style={styles.input}
            left={<TextInput.Icon icon="lock" />}
            right={
              <TextInput.Icon 
                icon={secureText ? "eye" : "eye-off"} 
                onPress={() => setSecureText(!secureText)} 
              />
            }
          />

          <View style={styles.row}>
            <View style={styles.rememberSection}>
              <Checkbox
                status={rememberMe ? 'checked' : 'unchecked'}
                onPress={() => setRememberMe(!rememberMe)}
                color="#6200ee"
              />
              <Text style={styles.labelText}>Lembrar</Text>
            </View>

            <TouchableOpacity onPress={() => console.log('Recuperar senha')}>
              <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
            </TouchableOpacity>
          </View>

          <Button 
            mode="contained" 
            onPress={handleLogin} // Chama a função do Firebase
            loading={loading} // Mostra o círculo de carregamento
            disabled={loading}
            style={styles.button}
            contentStyle={styles.buttonContent}
          >
            Acessar
          </Button>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Não tem uma conta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.signupLink}>Cadastre-se</Text>
            </TouchableOpacity>
          </View>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  card: {
    elevation: 4,
    borderRadius: 12,
    paddingVertical: 10,
  },
  title: {
    textAlign: 'center',
    marginBottom: 25,
    fontWeight: 'bold',
    fontSize: 24,
    color: '#6200ee',
  },
  input: {
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  rememberSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -8,
  },
  labelText: {
    fontSize: 14,
  },
  forgotPassword: {
    color: '#6200ee',
    fontSize: 14,
    fontWeight: 'bold',
  },
  button: {
    borderRadius: 8,
    marginTop: 10,
  },
  buttonContent: {
    height: 48,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },
  signupText: {
    color: '#666',
    fontSize: 15,
  },
  signupLink: {
    color: '#6200ee',
    fontSize: 15,
    fontWeight: 'bold',
  },
});