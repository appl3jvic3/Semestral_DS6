import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Animated,
  Dimensions
} from 'react-native';
import playerInstance from '../database/Player';

const { width, height } = Dimensions.get('window');

export default function Inicio({ navigation }) {
  const [nameInput, setNameInput] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [highScore, setHighScore] = useState(0);

  // ─── REFERENCIAS PARA ANIMACIONES DEL FONDO EN CASCADA ───
  const animY1 = useRef(new Animated.Value(-150)).current;
  const animY2 = useRef(new Animated.Value(-150)).current;
  const animY3 = useRef(new Animated.Value(-150)).current;
  const animY4 = useRef(new Animated.Value(-150)).current;

  // Al cargar la pantalla, leemos los datos de AsyncStorage usando nuestra instancia POO
  // Al cargar la pantalla, leemos los datos de AsyncStorage y disparamos las animaciones
  useEffect(() => {
    const fetchPlayerData = async () => {
      await playerInstance.loadPlayerData();
      if (playerInstance.name) {
        setPlayerName(playerInstance.name);
        setHighScore(playerInstance.highScore);
        setIsRegistered(true);
      }
    };

    // Nos suscribimos al evento 'focus' para actualizar el récord
    const unsubscribe = navigation.addListener('focus', () => {
      fetchPlayerData();
    });

    // ─── NUEVA LÓGICA DE CASCADA 100% INFINITA Y CONSTANTE ───
    const arrancarCaidaInfinita = (animatedValue, duracion, retrasoInicial) => {
      // 1. La animación base de caída que se repite por siempre sin parar
      const cicloCaida = Animated.loop(
        Animated.timing(animatedValue, {
          toValue: height + 150,
          duration: duracion,
          useNativeDriver: true,
        })
      );

      // 2. Aplicamos el retraso inicial SOLO una vez al arrancar la app
      if (retrasoInicial > 0) {
        Animated.sequence([
          Animated.delay(retrasoInicial),
          Animated.timing(animatedValue, {
            toValue: height + 150,
            duration: duracion * ((height + 150 - animatedValue._value) / (height + 300)), // Ajuste de tiempo inicial
            useNativeDriver: true,
          })
        ]).start(() => {
          // Una vez pasa el primer retraso, entra en el bucle infinito directo
          animatedValue.setValue(-150);
          cicloCaida.start();
        });
      } else {
        // Si no tiene retraso (elemento 1), arranca el bucle directo
        cicloCaida.start();
      }
    };

    // Disparamos cada elemento con su tiempo de caída y su retraso de salida inicial
    arrancarCaidaInfinita(animY1, 6000, 0);       // Xilófono 1: Sale de inmediato
    arrancarCaidaInfinita(animY2, 8000, 1500);    // Nota 1: Espera 1.5s solo al principio
    arrancarCaidaInfinita(animY3, 7000, 3000);    // Xilófono 2: Espera 3s solo al principio
    arrancarCaidaInfinita(animY4, 9000, 4500);    // Nota 2: Espera 4.5s solo al principio

    return unsubscribe;
  }, [navigation]);

  // Manejo del registro del primer nombre (Orientado a Objetos + Alerta de Privacidad Play Store)
  const handleRegister = async () => {
    if (nameInput.trim() === '') {
      alert('¡Por favor, dinos tu nombre para jugar! 🎵');
      return;
    }
    // Limitamos a un apodo o primer nombre para cumplir con las políticas de Familias de Google
    await playerInstance.savePlayerName(nameInput.trim());
    setPlayerName(playerInstance.name);
    setHighScore(playerInstance.highScore);
    setIsRegistered(true);
  };

  // Iniciar una nueva partida
  const handleStartGame = (modo) => {
    playerInstance.resetCurrentScore(); 
    navigation.navigate('Actividad', { modo: modo }); // Pasamos si es 'libre' o 'juego'
  };

  // Función para cerrar la sesión del niño actual
  const handleLogout = async () => {
    await playerInstance.clearPlayerData(); // Llama al método POO que acabamos de crear
    
    // Reseteamos los estados de la pantalla para obligar a registrar un nuevo nombre
    setNameInput('');
    setPlayerName('');
    setHighScore(0);
    setIsRegistered(false);
  };

  return (
    <View style={styles.container}>
      
      {/* ─── CAPA 1: FONDO MÁGICO EN MOVIMIENTO EN SEGUNDO PLANO ─── */}
      <View style={StyleSheet.absoluteFillObject}>
        
        {/* Xilófono Pastel Izquierda */}
        <Animated.View style={[styles.xilofonoFondo, { left: width * 0.08, transform: [{ translateY: animY1 }, { rotate: '15deg' }] }]}>
          <View style={[styles.tecla, { backgroundColor: '#FFB3BA', width: 65 }]} />
          <View style={[styles.tecla, { backgroundColor: '#FFDFBA', width: 55 }]} />
          <View style={[styles.tecla, { backgroundColor: '#FFFFBA', width: 45 }]} />
        </Animated.View>

        {/* Nota Musical Centro-Derecha */}
        <Animated.View style={[styles.notaFondo, { left: width * 0.75, transform: [{ translateY: animY2 }, { rotate: '-20deg' }] }]}>
          <Text style={{ fontSize: 45 }}>🎵</Text>
        </Animated.View>

        {/* Xilófono Pastel Derecha */}
        <Animated.View style={[styles.xilofonoFondo, { left: width * 0.65, transform: [{ translateY: animY3 }, { rotate: '-12deg' }] }]}>
          <View style={[styles.tecla, { backgroundColor: '#BFFCC6', width: 60 }]} />
          <View style={[styles.tecla, { backgroundColor: '#B3C5FF', width: 50 }]} />
          <View style={[styles.tecla, { backgroundColor: '#D6AAFF', width: 40 }]} />
        </Animated.View>

        {/* Nota Musical Centro-Izquierda */}
        <Animated.View style={[styles.notaFondo, { left: width * 0.25, transform: [{ translateY: animY4 }, { rotate: '25deg' }] }]}>
          <Text style={{ fontSize: 48 }}>🎶</Text>
        </Animated.View>

      </View>

      {/* ─── CAPA 2: INTERFAZ DE USUARIO (REDIRECCIÓN Y FORMULARIOS) ─── */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.card}>
            
            <Text style={styles.emojiLogo}>🎈✨🎺</Text>
            <Text style={styles.title}>¡Xilofono Magico!</Text>

            {!isRegistered ? (
              /* VISTA DE REGISTRO INICIAL */
              <View style={styles.formContainer}>
                <Text style={styles.subtitle}>¿Cómo te llamas, amiguito?</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Escribe tu nombre aquí..."
                  placeholderTextColor="#95A5A6"
                  value={nameInput}
                  onChangeText={setNameInput}
                  maxLength={15}
                />
                <TouchableOpacity style={styles.button} onPress={handleRegister}>
                  <Text style={styles.buttonText}>¡Empezar la aventura! 🚀</Text>
                </TouchableOpacity>
              </View>
            ) : (
              /* VISTA DEL NIÑO YA REGISTRADO EN LA BASE DE DATOS */
              <View style={styles.welcomeContainer}>
                <Text style={styles.welcomeText}>¡Hola, <Text style={styles.highlight}>{playerName}</Text>! ✨</Text>
                
                <View style={styles.scoreBadge}>
                  <Text style={styles.scoreLabel}>🏆 Tu récord actual:</Text>
                  <Text style={styles.scoreValue}>{highScore} aciertos</Text>
                </View>
                {/* 👤 NUEVO BOTÓN PARA CAMBIAR JUGADOR */}
                      <TouchableOpacity onPress={handleLogout} style={styles.botonCambiarUsuario}>
                        <Text style={styles.textoCambiarUsuario}>👤 ¿No eres tú? Cambiar de jugador</Text>
                      </TouchableOpacity>

    

                {/* BOTÓN MODO LIBRE */}
                <TouchableOpacity 
                  style={[styles.button, styles.practiceButton]} 
                  onPress={() => handleStartGame('libre')}
                >
                  <Text style={styles.buttonText}>🎹 Explorar Teclado (Práctica)</Text>
                </TouchableOpacity>

                {/* BOTÓN MODO DESAFÍO */}
                <TouchableOpacity 
                  style={[styles.button, styles.playButton, { marginTop: 15 }]} 
                  onPress={() => handleStartGame('juego')}
                >
                  <Text style={styles.buttonText}>🚀 Iniciar Desafío (Prueba)</Text>
                </TouchableOpacity>
              </View>
            )}

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF0F5', // Color base rosa pastel suave de fondo
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.93)', // Blanco semi-transparente para leer perfecto encima del fondo móvil
    borderRadius: 30,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  emojiLogo: {
    fontSize: 50,
    marginBottom: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 20,
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#5D6D7E',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 55,
    backgroundColor: '#F2F4F4',
    borderRadius: 15,
    paddingHorizontal: 20,
    fontSize: 18,
    color: '#2C3E50',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#D5DBDB',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2ECC71', // Verde alegre
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 30,
    width: '100%',
    alignItems: 'center',
    elevation: 2,
  },
  practiceButton: {
    backgroundColor: '#3498DB', // Azul amigable para practicar
  },
  playButton: {
    backgroundColor: '#FF5733', // Naranja vibrante para acción principal
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  welcomeContainer: {
    width: '100%',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    color: '#2C3E50',
    marginBottom: 20,
    textAlign: 'center',
  },
  highlight: {
    fontWeight: 'bold',
    color: '#3498DB',
  },
  scoreBadge: {
    backgroundColor: '#FEF9E7',
    borderWidth: 2,
    borderColor: '#F1C40F',
    borderRadius: 20,
    padding: 15,
    width: '100%',
    alignItems: 'center',
    marginBottom: 25,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  scoreValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F1C40F',
    marginTop: 5,
  },
  /* ESTILOS DE ELEMENTOS ANIMADOS DE FONDO */
  xilofonoFondo: {
    position: 'absolute',
    padding: 8,
    backgroundColor: '#E2ECE9',
    borderRadius: 10,
    alignItems: 'center',
    gap: 4,
    opacity: 0.5, // Opacidad baja para no competir visualmente con el texto
  },
  tecla: {
    height: 12,
    borderRadius: 3,
  },
  notaFondo: {
    position: 'absolute',
    opacity: 0.4,
  },
});