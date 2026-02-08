import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Text, Appbar, Menu, Divider, Provider } from 'react-native-paper';
import { auth } from '../config/firebaseConfig';

export default function HomePage({ navigation }) {
  
  const [visible, setVisible] = useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleLogout = () => {
    closeMenu();
    auth.signOut().then(() => {
      navigation.replace('Login');
    });
  };

  return (
    <Provider>
      <View style={styles.mainContainer}>
        {/* Barra Superior (Header) */}
        <Appbar.Header style={styles.header}>
          {/* Botão Esquerda: Abre o Menu Lateral (se configurado) */}
          <Appbar.Action icon="menu" onPress={() => navigation.openDrawer()} />
          
          <Appbar.Content title="App TCC" titleStyle={styles.headerTitle} />

          {/* Botão Direita: Menu de Usuário */}
          <Menu
            visible={visible}
            onDismiss={closeMenu}
            anchor={
              <Appbar.Action icon="account-circle" color="white" onPress={openMenu} />
            }
          >
            <Menu.Item onPress={() => {}} title="Meu Perfil" icon="account" />
            <Divider />
            <Menu.Item onPress={handleLogout} title="Sair" icon="logout" />
          </Menu>
        </Appbar.Header>

        {/* Conteúdo da Página */}
        <View style={styles.content}>
          <Title>Bem-vindo ao App!</Title>
          <Text>Você está logado como: {auth.currentUser?.email}</Text>
        </View>
      </View>
    </Provider>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#6200ee',
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});