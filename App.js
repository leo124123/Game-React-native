import { StyleSheet, View, ImageBackground, SafeAreaView, StatusBar } from 'react-native';
import { useState } from 'react';
import StartGameScreen from './screens/StartGameScreen';
import { LinearGradient } from 'expo-linear-gradient';
import GameScreen from './screens/GameScreen';
import GameOverScreen from './screens/GameOverScreen';
import Color from './Constants/Colors';
import { useFonts } from 'expo-font';
import AppLoading from 'expo-app-loading';

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [userNumber, setUserNumber] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [guessRounds, setGuessRounds] = useState(0);

  const [fontsLoaded] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf'),
  });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  function pickNumberHandler(pickedNumber) {
    setUserNumber(pickedNumber);
    setGameStarted(true);
    setGameOver(false);
    setGuessRounds(0);
  }

  function gameOverHandler(rounds) {
    setGuessRounds(rounds);
    setGameOver(true);
  }

  function startNewGameHandler() {
    setGameStarted(false);
    setGameOver(false);
    setUserNumber(null);
    setGuessRounds(0);
  }
  

  let screen = <StartGameScreen onPickNumber={pickNumberHandler} />;

  if (gameStarted) {
    screen = <GameScreen userNumber={userNumber} onGameOver={gameOverHandler} />;
  }
  
  if (gameOver && userNumber !== null) {
    screen = <GameOverScreen userNumber={userNumber} guessRounds={guessRounds} onStartNewGame={startNewGameHandler} />;
  }
  
  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Color.Primary800}
        translucent={false}
      />
      <LinearGradient
        colors={[Color.Primary800, Color.Primary700, Color.Accent500]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.rootScreen}
      >
      <ImageBackground
        source={require('./assets/img/background.png')}
        resizeMode="cover"
        style={styles.rootScreen}
        imageStyle={styles.backgroundImage}
      >
        <SafeAreaView style={styles.rootScreen}>
          {screen}
        </SafeAreaView>
      </ImageBackground>
    </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  rootScreen: {
    flex: 1,
  },
  backgroundImage: {
    opacity: 0.16,
  },
});
