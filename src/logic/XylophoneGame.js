import { Audio } from 'expo-av';
import playerInstance from '../database/Player';

class XylophoneGame {
  constructor() {
    this.notes = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    
    this.audioFiles = {
      'Do': require('../../assets/sounds/do.mp3'),
      'Re': require('../../assets/sounds/re.mp3'),
      'Mi': require('../../assets/sounds/mi.mp3'),
      'Fa': require('../../assets/sounds/fa.mp3'),
      'Sol': require('../../assets/sounds/sol.mp3'),
      'La': require('../../assets/sounds/la.mp3'),
      'Si': require('../../assets/sounds/si.mp3'),
    };

    this.currentCorrectNote = '';
    this.playbackObject = null;
  }

  async initAudio() {
    if (!this.playbackObject) {
      this.playbackObject = new Audio.Sound();
    }
  }

  generateRandomNote() {
    const randomIndex = Math.floor(Math.random() * this.notes.length);
    this.currentCorrectNote = this.notes[randomIndex];
    return this.currentCorrectNote;
  }

  async playNoteSound(noteName) {
    try {
      await this.initAudio();
      await this.playbackObject.unloadAsync(); 
      await this.playbackObject.loadAsync(this.audioFiles[noteName]);
      await this.playbackObject.playAsync();
    } catch (error) {
      console.error(`Error al reproducir la nota ${noteName}:`, error);
    }
  }

  async playCurrentChallenge() {
    if (this.currentCorrectNote) {
      await this.playNoteSound(this.currentCorrectNote);
    }
  }

  verifyAnswer(selectedNote) {
    if (selectedNote === this.currentCorrectNote) {
      playerInstance.incrementScore();
      return true;
    }
    return false;
  }

  async unloadGameAudio() {
    if (this.playbackObject) {
      try {
        await this.playbackObject.unloadAsync();
      } catch (e) {
        // Audio liberado
      }
    }
  }
}

const xylophoneGameInstance = new XylophoneGame();
export default xylophoneGameInstance;