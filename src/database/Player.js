import AsyncStorage from '@react-native-async-storage/async-storage';

class Player {
  constructor() {
    this.name = '';
    this.currentScore = 0;
    this.highScore = 0;
  }

  setName(name) {
    this.name = name;
  }

  incrementScore() {
    this.currentScore += 1;
  }

  resetCurrentScore() {
    this.currentScore = 0;
  }

  async savePlayerName(name) {
    try {
      this.name = name;
      await AsyncStorage.setItem('@username', name);
    } catch (error) {
      console.error("Error al guardar el nombre:", error);
    }
  }

  async checkAndUpdateHighScore() {
    if (this.currentScore > this.highScore) {
      this.highScore = this.currentScore;
      try {
        await AsyncStorage.setItem('@high_score', this.highScore.toString());
        return true; 
      } catch (error) {
        console.error("Error al guardar el récord:", error);
      }
    }
    return false;
  }

  async loadPlayerData() {
    try {
      const savedName = await AsyncStorage.getItem('@username');
      const savedHighScore = await AsyncStorage.getItem('@high_score');

      if (savedName !== null) this.name = savedName;
      if (savedHighScore !== null) this.highScore = parseInt(savedHighScore, 10);
    } catch (error) {
      console.error("Error al cargar datos del jugador:", error);
    }
  }
  // Nuevo método para limpiar el perfil del dispositivo (POO limpia)
  async clearPlayerData() {
    try {
      this.name = '';
      this.currentScore = 0;
      this.highScore = 0;
      await AsyncStorage.removeItem('@username');
      // Nota: Si quieres mantener el récord histórico del dispositivo, no borres '@high_score'.
      // Pero si el nuevo niño debe empezar con 0 aciertos, descomenta la siguiente línea:
      // await AsyncStorage.removeItem('@high_score');
    } catch (error) {
      console.error("Error al borrar datos del jugador:", error);
    }
  }
}


export default new Player();