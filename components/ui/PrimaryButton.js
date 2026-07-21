import { Text, Pressable, View, StyleSheet, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Color from "../../Constants/Colors";

function PrimaryButton({ children, onPress }) {
  return (
    <View style={styles.buttonOuterContainer}>
      <Pressable
        onPress={onPress}
        android_ripple={{ color: Color.Primary600 }}
        style={({ pressed }) => [
          styles.buttonInnerContainer,
          pressed && styles.pressed,
        ]}
      >
        <LinearGradient
          colors={[Color.Primary500, Color.Primary600]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <Text style={styles.buttonText}>{children}</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

export default PrimaryButton;

const styles = StyleSheet.create({
  buttonOuterContainer: {
    margin: 4,
    borderRadius: 24,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 10,
        shadowOpacity: 0.28,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  buttonInnerContainer: {
    borderRadius: 24,
  },
  gradient: {
    paddingVertical: 13,
    paddingHorizontal: 20,
    minWidth: 100,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "900",
    fontFamily: 'open-sans-bold',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
});