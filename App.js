import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importación de pantallas (las crearemos en el siguiente paso)
import Inicio from './src/screens/Inicio';
import Actividad from './src/screens/Actividad';
import Resultados from './src/screens/Resultados';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Inicio"
        screenOptions={{
          headerStyle: { backgroundColor: '#4A90E2' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen 
          name="Inicio" 
          component={Inicio} 
          options={{ title: '🎵 ¡El Xilófono Mágico! 🎵' }}
        />
        <Stack.Screen 
          name="Actividad" 
          component={Actividad} 
          options={{ title: '¿Qué nota suena?' }}
        />
        <Stack.Screen 
          name="Resultados" 
          component={Resultados} 
          options={{ title: '🎉 ¡Fin del Juego! 🎉', headerLeft: null }} // Evita que vuelvan atrás sin reiniciar
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}