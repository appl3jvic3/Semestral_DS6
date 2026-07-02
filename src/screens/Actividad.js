import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import xylophoneGameInstance from '../logic/XylophoneGame';
import playerInstance from '../database/Player';

export default function Actividad({ route, navigation }) {
  // Capturamos el modo enviado ('libre' o 'juego'). Si no viene ninguno, por defecto es 'juego'
  const { modo } = route.params || { modo: 'juego' };
  const esModoLibre = modo === 'libre';

  const [currentChallenge, setCurrentChallenge] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState(
    esModoLibre ? '¡Toca las teclas para descubrir sus sonidos! 🎹' : '¡Presta mucha atención! 👂'
  );
  const [round, setRound] = useState(1);
  const totalRounds = 5;

  const noteColors = {
    'Do': '#FF3B30', 'Re': '#FF9500', 'Mi': '#FFCC00', 
    'Fa': '#4CD964', 'Sol': '#5AC8FA', 'La': '#007AFF', 'Si': '#5856D6',
  };

  useEffect(() => {
    // Solo iniciamos las rondas automáticas si estamos en el modo de juego real
    if (!esModoLibre) {
      startNewRound();
    }

    return () => {
      xylophoneGameInstance.unloadGameAudio();
    };
  }, [modo]);

  const startNewRound = async () => {
    const targetNote = xylophoneGameInstance.generateRandomNote();
    setCurrentChallenge(targetNote);
    setFeedbackMessage('¡Escucha con atención! 🎵');
    
    setTimeout(async () => {
      await xylophoneGameInstance.playCurrentChallenge();
    }, 600);
  };

  const handleReplayChallenge = async () => {
    if (!esModoLibre) {
      await xylophoneGameInstance.playCurrentChallenge();
    }
  };

  const handleNotePress = async (note) => {
    // 1. Siempre suena la nota que el niño toca (Feedback interactivo)
    await xylophoneGameInstance.playNoteSound(note);

    if (esModoLibre) {
      // Dinámica de Práctica: Solo le mostramos el nombre de la nota gigante
      setFeedbackMessage(`¡Tocaste la nota: ${note}! ✨`);
    } else {
      // Dinámica de Juego Evaluativo
      const isCorrect = xylophoneGameInstance.verifyAnswer(note);

      if (isCorrect) {
        setFeedbackMessage('🌟 ¡Excelente! ¡Adivinaste! 🌟');
      } else {
        setFeedbackMessage(`¡Casi! Esa fue la nota ${note}. ¡Intenta otra vez! 💪`);
      }

      setTimeout(() => {
        if (round < totalRounds) {
          setRound(prev => prev + 1);
          startNewRound();
        } else {
          navigation.navigate('Resultados');
        }
      }, 1800);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      
      {/* PANEL SUPERIOR: Se adapta condicionalmente al modo */}
      <View style={styles.headerInfo}>
        {esModoLibre ? (
          <Text style={styles.modeTitle}>Mode: 🎨 Exploración Libre</Text>
        ) : (
          <>
            <Text style={styles.roundText}>Ronda: {round} / {totalRounds}</Text>
            <Text style={styles.scoreText}>Aciertos: {playerInstance.currentScore}</Text>
          </>
        )}
      </View>

      {/* CAJA DE FEEDBACK */}
      <View style={styles.feedbackContainer}>
        <Text style={styles.feedbackText}>{feedbackMessage}</Text>
        
        {/* Ocultamos el botón de repetir reto si está practicando libre */}
        {!esModoLibre && (
          <TouchableOpacity style={styles.replayButton} onPress={handleReplayChallenge}>
            <Text style={styles.replayButtonText}>🔊 Escuchar reto de nuevo</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* CUERPO DEL XILÓFONO */}
      <View style={styles.xylophoneContainer}>
        {xylophoneGameInstance.notes.map((note) => (
          <TouchableOpacity
            key={note}
            style={[styles.xyloBar, { backgroundColor: noteColors[note] }]}
            onPress={() => handleNotePress(note)}
            activeOpacity={0.7}
          >
            <View style={styles.screw} />
            <Text style={styles.noteLabel}>{note}</Text>
            <View style={styles.screw} />
          </TouchableOpacity>
        ))}
      </View>

      {/* BOTÓN FLOTANTE: Solo aparece en Modo Libre para saltar al juego real */}
      {esModoLibre && (
        <TouchableOpacity 
          style={styles.floatingGoButton} 
          onPress={() => {
            playerInstance.resetCurrentScore();
            navigation.navigate('Actividad', { modo: 'juego' });
          }}
        >
          <Text style={styles.floatingButtonText}>🚀 ¡Ya practiqué, empezar examen!</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F7', padding: 15 },
  headerInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 2,
  },
  modeTitle: { fontSize: 18, fontWeight: 'bold', color: '#3498DB', textAlign: 'center', width: '100%' },
  roundText: { fontSize: 18, fontWeight: 'bold', color: '#34495E' },
  scoreText: { fontSize: 18, fontWeight: 'bold', color: '#2ECC71' },
  feedbackContainer: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 15, alignItems: 'center', marginBottom: 20, elevation: 2 },
  feedbackText: { fontSize: 18, fontWeight: '600', color: '#2C3E50', textAlign: 'center', marginBottom: 10, height: 50 },
  replayButton: { backgroundColor: '#3498DB', paddingVertical: 8, paddingHorizontal: 20, borderRadius: 12 },
  replayButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  xylophoneContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'stretch', backgroundColor: '#E5E8E8', borderRadius: 25, paddingVertical: 20, paddingHorizontal: 10, elevation: 3 },
  xyloBar: { flex: 1, marginHorizontal: 4, borderRadius: 15, justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, shadowColor: '#000', shadowOffset: { width: 2, height: 2 }, shadowOpacity: 0.3, shadowRadius: 3, elevation: 4 },
  screw: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#BDC3C7' },
  noteLabel: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', transform: [{ rotate: '-90deg' }] },
  floatingGoButton: {
    backgroundColor: '#E67E22',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
  },
  floatingButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' }
});