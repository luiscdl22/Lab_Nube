import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaProductosScreen from './screens/ListaProductosScreen';
import FormularioProductoScreen from './screens/FormularioProductoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Lista" component={ListaProductosScreen} options={{ title: 'Inventario' }} />
        <Stack.Screen name="Formulario" component={FormularioProductoScreen} options={{ title: 'Producto' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}