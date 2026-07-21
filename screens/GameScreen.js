import { View, Text, StyleSheet, Alert } from "react-native";
import { useState, useEffect } from "react";
import Title from "../components/ui/Title";
import NumberContainer from "../components/game/NumberContainer";
import PrimaryButton from "../components/ui/PrimaryButton";
import Color from "../Constants/Colors";

// Function to generate a random number between min and max, excluding a specific number

function generateRandomBetween(min, max, exclude) {
    if (min > max) {
        return min;
    }

    let rndNum;
    const rangeSize = max - min + 1;

    do {
        rndNum = Math.floor(Math.random() * rangeSize) + min;
    } while (rndNum === exclude && rangeSize > 1);

    return rndNum;
}


function GameScreen({userNumber, onGameOver}) {
     const [minBoundary, setMinBoundary] = useState(1);
     const [maxBoundary, setMaxBoundary] = useState(100);
     const [currentGuess, setCurrentGuess] = useState(() => generateRandomBetween(1, 100, userNumber));
     const [rounds, setRounds] = useState(0);
     useEffect(() => { 
        if (currentGuess === userNumber) {
            onGameOver(rounds + 1);
            Alert.alert('Game Over', 'The opponent guessed your number!', [{ text: 'OK', style: 'default' }]);
        }
     }, [currentGuess, userNumber, onGameOver, rounds]);
     const distanceToTarget = Math.abs(userNumber - currentGuess);
     const remainingValues = maxBoundary - minBoundary + 1;
      
     function nextGuessHandler(direction) {
        
        if ((direction === 'lower' && currentGuess < userNumber) || (direction === 'greater' && currentGuess > userNumber)) {
            Alert.alert("Don't lie!", "You know that this is wrong...", [{ text: 'Sorry!', style: 'cancel' }]);
            return;
        }
        
        let newMin = minBoundary;
        let newMax = maxBoundary;
        
        if (direction === 'lower') {
            newMax = currentGuess - 1;
        } else {
            newMin = currentGuess + 1;
        }
        
        setMinBoundary(newMin);
        setMaxBoundary(newMax);
        setRounds(prevRounds => prevRounds + 1);
        
        const newRndNumber = generateRandomBetween(newMin, newMax, currentGuess);
        setCurrentGuess(newRndNumber);
     }
        return (
                <View style={styles.screen}>
                        <Title>Opponent's Guess</Title>

                        <View style={styles.heroCard}>
                            <Text style={styles.heroLabel}>Your secret number</Text>
                            <Text style={styles.heroValue}>{userNumber}</Text>
                            <Text style={styles.heroSubtext}>
                                {distanceToTarget === 0 ? 'Perfect hit!' : `${distanceToTarget} away from the current guess`}
                            </Text>
                        </View>

                        <NumberContainer>{currentGuess}</NumberContainer>

                        <View style={styles.infoRow}>
                            <View style={styles.infoCard}>
                                <Text style={styles.infoLabel}>Range left</Text>
                                <Text style={styles.infoValue}>{remainingValues} values</Text>
                            </View>
                            <View style={styles.infoCard}>
                                <Text style={styles.infoLabel}>Bounds</Text>
                                <Text style={styles.infoValue}>{minBoundary} - {maxBoundary}</Text>
                            </View>
                        </View>

                        <View style={styles.panel}> 
                            <Text style={styles.text}>Higher or lower?</Text>
                            <View style={styles.buttonContainer}>
                              <View style={styles.buttonBox}>
                                 <PrimaryButton onPress={() => nextGuessHandler('lower')}>Lower</PrimaryButton>
                              </View>
                              <View style={styles.buttonBox}>
                                 <PrimaryButton onPress={() => nextGuessHandler('greater')}>Higher</PrimaryButton>
                               </View>
                            </View>
                        </View>
                </View>
        );
}

export default GameScreen;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    heroCard: {
        width: '100%',
        maxWidth: 360,
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.06)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.12)',
        alignItems: 'center',
        marginBottom: 10,
    },
    heroLabel: {
        fontSize: 11,
        color: Color.Accent500,
        fontFamily: 'open-sans-bold',
        fontWeight: '800',
        letterSpacing: 1.1,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    heroValue: {
        fontSize: 28,
        color: 'white',
        fontFamily: 'open-sans-bold',
        fontWeight: '900',
    },
    heroSubtext: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.75)',
        fontFamily: 'open-sans',
        marginTop: 4,
    },
    infoRow: {
        flexDirection: 'row',
        width: '100%',
        maxWidth: 360,
        marginBottom: 12,
        gap: 8,
    },
    infoCard: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
    },
    infoLabel: {
        fontSize: 10,
        color: Color.Accent500,
        fontFamily: 'open-sans-bold',
        fontWeight: '800',
        letterSpacing: 1,
        textTransform: 'uppercase',
        marginBottom: 2,
    },
    infoValue: {
        fontSize: 13,
        color: 'white',
        fontFamily: 'open-sans-bold',
        fontWeight: '700',
    },
    panel: {
        width: '100%',
        maxWidth: 360,
        padding: 16,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.04)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
    },
    text: {
        fontSize: 15,
        color: Color.Accent500,
        fontFamily: 'open-sans-bold',
        textAlign: 'center',
        marginVertical: 12,
        fontWeight: '700',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 6,
        width: '100%',
    },
    buttonBox: {
        flex: 1,
        marginHorizontal: 5,
    },
});