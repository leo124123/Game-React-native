import { TextInput, View, Text, StyleSheet, Alert, Platform } from "react-native";
import { useState } from "react";
import PrimaryButton from "../components/ui/PrimaryButton";
import Color from "../Constants/Colors";

function StartGameScreen({ onPickNumber }) {
    const [enteredValue, setEnteredValue] = useState('');

    function numberInputHandler(enteredText) {
        setEnteredValue(enteredText);
    }

    function resetInputHandler() {
        setEnteredValue('');
    }

    function confirmInputHandler() {
        const chosenNumber = parseInt(enteredValue);
        if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
            Alert.alert(
                'Invalid number!',
                'Please enter a valid number between 1 and 99.',
                [{ text: 'Okay', style: 'destructive', onPress: resetInputHandler }]
            );
            return;
        }
        onPickNumber(chosenNumber);
    }

    return (
        <View style={styles.wrapper}>
            <View style={styles.inputContainer}>
                <View style={styles.labelBadge}>
                    <Text style={styles.labelText}>Choose your number</Text>
                </View>
                <TextInput style={styles.numberInput} maxLength={2}
                 keyboardType="number-pad" autoCapitalize="none" autoCorrect={false}
                 value={enteredValue}
                 onChangeText={numberInputHandler}
                 placeholder="00"
                 placeholderTextColor="rgba(255,255,255,0.24)"
                 />
                 <View style={styles.buttonsContainer}>
                    <View style={styles.buttonContainer}>
                        <PrimaryButton onPress={resetInputHandler}>Reset</PrimaryButton>
                    </View>
                    <View style={styles.buttonContainer}>
                        <PrimaryButton onPress={confirmInputHandler}>Confirm</PrimaryButton>
                    </View>
                 </View>
            </View>
        </View>
    )
}

export default StartGameScreen;

const styles = StyleSheet.create({
     wrapper: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 20,
     },
     inputContainer: {
        flexDirection: 'column',
        alignItems: 'center',
        alignSelf: 'center',
        marginHorizontal: 16,
        padding: 22,
        paddingVertical: 26,
        backgroundColor: 'rgba(78, 3, 41, 0.97)',
        borderRadius: 28,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.16)',
        width: '100%',
        maxWidth: 360,
        ...Platform.select({
            ios: {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 14 },
                shadowRadius: 18,
                shadowOpacity: 0.28,
            },
            android: {
                elevation: 10,
            },
        }),
     },
     labelBadge: {
        marginBottom: 14,
        paddingVertical: 7,
        paddingHorizontal: 14,
        borderRadius: 999,
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.12)',
     },
     labelText: {
        color: Color.Accent500,
        fontSize: 12,
        fontFamily: 'open-sans-bold',
        fontWeight: '800',
        letterSpacing: 1.2,
        textTransform: 'uppercase',
     },
     numberInput: {
            height: 64,
            width: 112,
            fontSize: 30,
            borderBottomColor: Color.Accent500,
            borderBottomWidth: 2.5,
            color: Color.Accent500,
            marginBottom: 20,            fontFamily: 'open-sans-bold',            fontWeight: '900',
            textAlign: 'center',
            letterSpacing: 1.2,
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderRadius: 14,
        },
        buttonsContainer: {
            flexDirection: 'row',
            justifyContent: 'center',
            width: '100%',
            marginTop: 6,
        },
        buttonContainer: {
            flex: 1,
            marginHorizontal: 5,
        }

});