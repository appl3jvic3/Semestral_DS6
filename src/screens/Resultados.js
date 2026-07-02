import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import playerInstance from '../database/Player';

export default function Resultados({ navigation }) {
  const [isNewRecord, setIsNewRecord] = useState(false);
  const finalScore = playerInstance.currentScore;

  // Al cargar la pantalla, verificamos si el puntaje actual rompe el récord guardado en la BD
  useEffect(() => {
    const updateScores = async () => {
      // Método POO que compara, guarda en AsyncStorage y retorna un booleano si es nuevo récord
      const recordBroken = await playerInstance.checkAndUpdateHighScore();
      setIsNewRecord(recordBroken);
    };

    updateScores();
  }, []);

  // Función para volver a jugar inmediatamente (reseteando la puntuación actual)
  const handlePlayAgain = () => {
    playerInstance.resetCurrentScore();
    navigation.navigate('Actividad');
  };

  // Función para ir a la pantalla principal
  const handleGoHome = () => {
    navigation.navigate('Inicio');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        
        {/* Renderizado condicional con tacto pedagógico para motivar al niño */}
        {isNewRecord ? (
          <View style={styles.iconContainer}>
            <Text style={styles.emojiLogo}>🏆👑🎉</Text>
            <Text style={styles.recordTitle}>¡NUEVO RÉCORD!</Text>
          </View>
        ) : (
          <View style={styles.iconContainer}>
            <Text style={styles.emojiLogo}>🌟🎶👏</Text>
            <Text style={styles.title}>¡Lo hiciste genial!</Text>
          </View>
        )}

        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Lograste adivinar:</Text>
          <Text style={styles.scoreValue}>{finalScore} / 5</Text>
          <Text style={styles.scoreSublabel}>notas musicales correctamente</Text>
        </View>

        <Text style={styles.motivationalText}>
          {finalScore === 5 ? '¡Eres un maestro de la música! 🎻' : '¡Sigue practicando para afinar tu oído! 🎹'}
        </Text>

        {/* Botones de Control de Navegación Stack */}
        <View style={styles.buttonGroup}>
          <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={handlePlayAgain}>
            <Text style={styles.buttonText}>🔄 Jugar de nuevo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleGoHome}>
            <Text style={styles.buttonText}>🏠 Ir al Inicio</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EBF4FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    padding: 30,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  emojiLogo: {
    fontSize: 55,
    marginBottom: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
  },
  recordTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E67E22', // Color dorado/naranja llamativo
    textAlign: 'center',
  },
  scoreBox: {
    backgroundColor: '#F4F6F7',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  scoreValue: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#2E4053',
    marginVertical: 5,
  },
  scoreSublabel: {
    fontSize: 14,
    color: '#95A5A6',
    textAlign: 'center',
  },
  motivationalText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#27AE60',
    textAlign: 'center',
    marginBottom: 30,
  },
  buttonGroup: {
    width: '100%',
    gap: 12, // Separa los botones equitativamente
  },
  button: {
    borderRadius: 15,
    paddingVertical: 14,
    width: '100%',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#2ECC71', // Verde éxito
  },
  secondaryButton: {
    backgroundColor: '#3498DB', // Azul rey elegante
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});