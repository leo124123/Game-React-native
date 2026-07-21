import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useEffect } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import Color from '../Constants/Colors';
import PrimaryButton from '../components/ui/PrimaryButton';

function GameOverScreen({ userNumber, guessRounds, onStartNewGame }) {
    const scaleAnim = new Animated.Value(0);
    const opacityAnim = new Animated.Value(0);

    useEffect(() => {
        // Animation de entrada
        Animated.parallel([
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const scaleInterpolate = scaleAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0.3, 1],
    });

    return (
        <LinearGradient
            colors={[Color.Primary800, Color.Primary700, Color.Primary600]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.screen}
        >
            <View style={styles.container}>
                {/* Crown/Trophy Icon */}
                <Animated.View
                    style={[
                        styles.iconContainer,
                        {
                            transform: [{ scale: scaleInterpolate }],
                            opacity: opacityAnim,
                        },
                    ]}
                >
                    <Text style={styles.icon}>👑</Text>
                </Animated.View>

                {/* Game Over Title */}
                <Animated.View
                    style={[
                        styles.titleContainer,
                        { opacity: opacityAnim },
                    ]}
                >
                    <Text style={styles.title}>JUEGO TERMINADO</Text>
                    <View style={styles.underline} />
                </Animated.View>

                {/* Results Card */}
                <Animated.View
                    style={[
                        styles.resultsCard,
                        {
                            transform: [{ scale: scaleInterpolate }],
                            opacity: opacityAnim,
                        },
                    ]}
                >
                    <View style={styles.resultRow}>
                        <Text style={styles.label}>Número Secreto:</Text>
                        <Text style={styles.resultValue}>{userNumber}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.resultRow}>
                        <Text style={styles.label}>Intentos:</Text>
                        <Text style={styles.resultValue}>{guessRounds}</Text>
                    </View>
                </Animated.View>

                {/* Motivation Text */}
                <Animated.View style={[styles.motivationText, { opacity: opacityAnim }]}>
                    <Text style={styles.motivationTextContent}>
                        {guessRounds <= 2
                            ? '¡Increíble! ¡Eres un genio! 🧠'
                            : guessRounds <= 5
                            ? '¡Excelente trabajo! 🌟'
                            : guessRounds <= 8
                            ? 'Buen esfuerzo 💪'
                            : 'Más suerte la próxima vez 🎮'}
                    </Text>
                </Animated.View>

                {/* Button */}
                <View style={styles.buttonContainer}>
                    <PrimaryButton onPress={onStartNewGame}>
                        JUGAR DE NUEVO
                    </PrimaryButton>
                </View>
            </View>
        </LinearGradient>
    );
}

export default GameOverScreen;

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    container: {
        width: '100%',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    iconContainer: {
        marginBottom: 30,
    },
    icon: {
        fontSize: 80,
    },
    titleContainer: {
        marginBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontFamily: 'open-sans-bold',
        fontWeight: '900',
        color: Color.Accent500,
        letterSpacing: 2,
        textAlign: 'center',
    },
    underline: {
        height: 4,
        width: 120,
        backgroundColor: Color.Accent500,
        marginTop: 12,
        borderRadius: 2,
    },
    resultsCard: {
        width: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 20,
        paddingVertical: 30,
        paddingHorizontal: 25,
        marginBottom: 30,
        borderWidth: 2,
        borderColor: Color.Accent500,
        backdropFilter: 'blur(10px)',
    },
    resultRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: 10,
    },
    label: {
        fontSize: 16,
        color: '#fff',
        fontFamily: 'open-sans',
        fontWeight: '600',
    },
    resultValue: {
        fontSize: 28,
        fontFamily: 'open-sans-bold',
        fontWeight: '900',
        color: Color.Accent500,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        marginVertical: 15,
    },
    motivationText: {
        marginBottom: 40,
        alignItems: 'center',
    },
    motivationTextContent: {
        fontSize: 18,
        fontFamily: 'open-sans-bold',
        fontWeight: '700',
        color: Color.Accent500,
        textAlign: 'center',
    },
    buttonContainer: {
        width: '100%',
    },
});