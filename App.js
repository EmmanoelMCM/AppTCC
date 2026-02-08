import 'react-native-gesture-handler'; // Obrigatório ser a primeira linha
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider as PaperProvider } from 'react-native-paper';

import LoguinScreen from './scr/screens/LoginScreen';
import RegisterScreen from './scr/screens/RegisterScreen';
import HomePage from './scr/screens/HomePage';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Este é o Menu Lateral que aparece na esquerda
function DrawerRoutes() {
  return (
    <Drawer.Navigator initialRouteName="Principal"
    screenOptions={{ headerShown: false }}
    >
    
      <Drawer.Screen name="Principal" component={HomePage} options={{ title: 'Início' }} />
      {/* Aqui você pode adicionar outras telas que aparecerão no menu lateral */}
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        {/* O Stack gerencia quem está deslogado. Após o login, ele chama o Drawer */}
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoguinScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Home" component={DrawerRoutes} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}